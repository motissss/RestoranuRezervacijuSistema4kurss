import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

type DiningTable = {
  id: number
  seats: number
}

type Dish = {
  id: number
  name: string
  description: string | null
  price: string
  category: string | null
}

type Restaurant = {
  id: number
  name: string
  dishes: Dish[]
}

type MenuItem = {
  name: string
  description: string
  price: string
  category: string
}

type ReservationSummary = {
  id: number
  name: string
  reservation_date: string
  reservation_time: string
  guest_count: number
  table_number: number
}

const tables: DiningTable[] = [
  { id: 1, seats: 2 },
  { id: 2, seats: 4 },
  { id: 3, seats: 2 },
  { id: 4, seats: 4 },
  { id: 5, seats: 6 },
  { id: 6, seats: 2 },
]

const timeSlots = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00']

function formatPrice(price: string) {
  const value = Number(price)
  if (Number.isNaN(value)) {
    return price
  }
  return `${value.toFixed(2)} €`
}

function getDate(daysFromToday: number) {
  const date = new Date()
  date.setDate(date.getDate() + daysFromToday)
  return date.toLocaleDateString('sv-SE')
}

function normalizeTime(value: string) {
  return value.slice(0, 5)
}

function App() {
  const [date, setDate] = useState(getDate(1))
  const [time, setTime] = useState('19:00')
  const [guestCount, setGuestCount] = useState(2)
  const [selectedTable, setSelectedTable] = useState<number | null>(null)
  const [category, setCategory] = useState('Viss')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [reservations, setReservations] = useState<ReservationSummary[]>([])
  const [reservationsError, setReservationsError] = useState('')
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [menuError, setMenuError] = useState('')

  useEffect(() => {
    fetch('/api/reservations')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Neizdevās ielādēt rezervācijas.')
        }

        return response.json() as Promise<ReservationSummary[]>
      })
      .then(setReservations)
      .catch(() => setReservationsError('Rezervāciju sarakstu neizdevās ielādēt.'))
  }, [])

  useEffect(() => {
    fetch('/api/restaurants')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Neizdevās ielādēt ēdienkarti.')
        }

        return response.json() as Promise<Restaurant[]>
      })
      .then(setRestaurants)
      .catch(() => setMenuError('Ēdienkarti neizdevās ielādēt.'))
  }, [])

  const menu: MenuItem[] = restaurants.flatMap((restaurant) =>
    restaurant.dishes.map((dish) => ({
      name: dish.name,
      description: dish.description ?? '',
      price: formatPrice(dish.price),
      category: dish.category ?? 'Cits',
    })),
  )

  const categories = ['Viss', ...Array.from(new Set(menu.map((item) => item.category)))]
  const activeCategory = categories.includes(category) ? category : 'Viss'
  const visibleMenu = activeCategory === 'Viss'
    ? menu
    : menu.filter((item) => item.category === activeCategory)

  const bookedTableIds = new Set(
    reservations
      .filter((reservation) => reservation.reservation_date === date && normalizeTime(reservation.reservation_time) === time)
      .map((reservation) => reservation.table_number),
  )

  function clearTableSelection() {
    setSelectedTable(null)
    setBookingOpen(false)
    setIsConfirmed(false)
  }

  async function confirmBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmissionError('')

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          reservation_date: date,
          reservation_time: time,
          guest_count: guestCount,
          table_number: selectedTable,
        }),
      })

      if (response.status === 409) {
        setSubmissionError('Šis galdiņš šajā laikā jau ir rezervēts. Izvēlies citu laiku vai galdiņu.')
        return
      }

      if (!response.ok) {
        setSubmissionError('Rezervāciju neizdevās saglabāt. Pārbaudi ievadītos datus un mēģini vēlreiz.')
        return
      }

      const savedReservation = await response.json() as ReservationSummary
      setReservations((currentReservations) => [savedReservation, ...currentReservations])
      setReservationsError('')
      setIsConfirmed(true)
    } catch {
      setSubmissionError('Neizdevās sazināties ar serveri. Pārbaudi, vai aizmugursistēma ir palaista, un mēģini vēlreiz.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function startNewBooking() {
    setSelectedTable(null)
    setBookingOpen(false)
    setIsConfirmed(false)
    setName('')
    setPhone('')
  }

  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#home">māja</a>
        <a className="header-link" href="#menu">Ēdienkarte</a>
        <a className="button button-small" href="#tables">Izvēlēties galdiņu</a>
      </header>

      <main id="home">
        <section className="intro">
          <p className="eyebrow">RESTORĀNS · VENTSPILS</p>
          <h1>Rezervē galdiņu</h1>
          <p>Izvēlies apmeklējuma laiku un galdiņu.</p>
        </section>

        <section className="card" id="tables">
          <h2>Rezervācijas informācija</h2>

          <div className="booking-fields">
            <label>
              Datums
              <input
                min={getDate(0)}
                type="date"
                value={date}
                onChange={(event) => {
                  setDate(event.target.value)
                  clearTableSelection()
                }}
              />
            </label>

            <label>
              Laiks
              <select
                value={time}
                onChange={(event) => {
                  setTime(event.target.value)
                  clearTableSelection()
                }}
              >
                {timeSlots.map((slot) => <option key={slot}>{slot}</option>)}
              </select>
            </label>

            <label>
              Viesi
              <select
                value={guestCount}
                onChange={(event) => {
                  setGuestCount(Number(event.target.value))
                  clearTableSelection()
                }}
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>{number}</option>
                ))}
              </select>
            </label>
          </div>

          <h2 className="table-heading">Pieejamie galdiņi</h2>
          <div className="table-list" aria-label="Restorāna galdiņi">
            {tables.map((table) => {
              const booked = bookedTableIds.has(table.id)
              const unavailable = booked || table.seats < guestCount
              const isSelected = selectedTable === table.id

              return (
                <button
                  aria-pressed={isSelected}
                  className={`table-button${isSelected ? ' selected' : ''}`}
                  disabled={unavailable}
                  key={table.id}
                  onClick={() => {
                    setSelectedTable(table.id)
                    setBookingOpen(false)
                    setIsConfirmed(false)
                  }}
                  type="button"
                >
                  <strong>Galdiņš {table.id}</strong>
                  <span>{table.seats} vietas{booked ? ' · aizņemts' : ''}</span>
                </button>
              )
            })}
          </div>

          {selectedTable !== null && !bookingOpen && !isConfirmed && (
            <div className="booking-step">
              <p>Izvēlēts galdiņš {selectedTable} · {date} · {time} · {guestCount} viesi</p>
              <button className="button" onClick={() => setBookingOpen(true)} type="button">
                Turpināt
              </button>
            </div>
          )}

          {selectedTable !== null && bookingOpen && !isConfirmed && (
            <form className="contact-form" onSubmit={confirmBooking}>
              <label>
                Vārds
                <input
                  autoComplete="name"
                  onChange={(event) => setName(event.target.value)}
                  required
                  value={name}
                />
              </label>
              <label>
                Tālrunis
                <input
                  autoComplete="tel"
                  onChange={(event) => setPhone(event.target.value)}
                  required
                  type="tel"
                  value={phone}
                />
              </label>
              {submissionError && <p className="form-error" role="alert">{submissionError}</p>}
              <button className="button" disabled={isSubmitting} type="submit">
                {isSubmitting ? 'Saglabā...' : 'Apstiprināt rezervāciju'}
              </button>
            </form>
          )}

          {selectedTable !== null && isConfirmed && (
            <div className="confirmation" role="status">
              <div>
                <strong>Paldies, {name}!</strong>
                <p>Galdiņš {selectedTable} ir rezervēts uz {date} plkst. {time} {guestCount} viesiem.</p>
              </div>
              <button className="button button-light" onClick={startNewBooking} type="button">
                Labi
              </button>
            </div>
          )}
        </section>

        <section className="card reservations-card" id="reservations">
          <h2>Saglabātās rezervācijas</h2>
          {reservationsError ? (
            <p className="reservation-error" role="alert">{reservationsError}</p>
          ) : reservations.length === 0 ? (
            <p className="empty-reservations">Pašlaik nav saglabātu rezervāciju.</p>
          ) : (
            <ul className="reservation-list">
              {reservations.map((reservation) => (
                <li className="reservation-item" key={reservation.id}>
                  <strong>{reservation.name}</strong>
                  <span>
                    {reservation.reservation_date} · {normalizeTime(reservation.reservation_time)} · Galdiņš {reservation.table_number} · {reservation.guest_count} viesi
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card menu-card" id="menu">
          <h2>Ēdienkarte</h2>
          {menuError ? (
            <p className="reservation-error" role="alert">{menuError}</p>
          ) : menu.length === 0 ? (
            <p className="empty-reservations">Ēdienkarte pašlaik nav pieejama.</p>
          ) : (
            <>
              <div className="categories" aria-label="Ēdienu kategorijas">
                {categories.map((item) => (
                  <button
                    aria-pressed={activeCategory === item}
                    className={activeCategory === item ? 'category active' : 'category'}
                    key={item}
                    onClick={() => setCategory(item)}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>
              <ul className="menu-list">
                {visibleMenu.map((item) => (
                  <li className="menu-item" key={`${item.name}-${item.category}-${item.price}`}>
                    <div>
                      <p className="menu-category">{item.category}</p>
                      <h3>{item.name}</h3>
                      <p className="menu-description">{item.description}</p>
                    </div>
                    <strong>{item.price}</strong>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        <span>māja · Ventspils</span>
        <span>Ventspils, Latvija</span>
      </footer>
    </div>
  )
}

export default App
