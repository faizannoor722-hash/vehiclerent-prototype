
import { useEffect, useMemo, useState } from 'react'
import './App.css'

// ------------------------------------------
// VEHICLE DATA
// ------------------------------------------

const starterVehicles = [
  {
    id: 1,
    registration: 'LEA-1234',
    name: 'Toyota Corolla',
    type: 'Sedan',
    year: 2024,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    dailyRate: 6500,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    registration: 'LEB-5678',
    name: 'Honda Civic',
    type: 'Sedan',
    year: 2025,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    dailyRate: 8500,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    registration: 'LEC-9012',
    name: 'Toyota Fortuner',
    type: 'SUV',
    year: 2024,
    seats: 7,
    transmission: 'Automatic',
    fuel: 'Diesel',
    dailyRate: 15000,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 4,
    registration: 'LED-3456',
    name: 'Kia Sportage',
    type: 'SUV',
    year: 2025,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    dailyRate: 11000,
    status: 'Under Maintenance',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 5,
    registration: 'LEE-7890',
    name: 'Suzuki Alto',
    type: 'Hatchback',
    year: 2024,
    seats: 4,
    transmission: 'Automatic',
    fuel: 'Petrol',
    dailyRate: 4000,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 6,
    registration: 'LEF-2468',
    name: 'Hyundai Tucson',
    type: 'SUV',
    year: 2025,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Petrol',
    dailyRate: 12500,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85',
  },
]

const sampleCustomers = [
  {
    id: 1,
    customerCode: 'CUS-1001',
    name: 'Ayesha Khan',
    phone: '03001234567',
    email: 'ayesha.khan@example.com',
    cnic: '35202-1234567-8',
    address: 'Johar Town, Lahore',
    joinedOn: dateOffset(-120),
  },
  {
    id: 2,
    customerCode: 'CUS-1002',
    name: 'Ahmed Ali',
    phone: '03111234567',
    email: 'ahmed.ali@example.com',
    cnic: '35202-2345678-9',
    address: 'Model Town, Lahore',
    joinedOn: dateOffset(-85),
  },
  {
    id: 3,
    customerCode: 'CUS-1003',
    name: 'Sara Ahmed',
    phone: '03211234567',
    email: 'sara.ahmed@example.com',
    cnic: '35202-3456789-0',
    address: 'Gulberg, Lahore',
    joinedOn: dateOffset(-45),
  },
]

// ------------------------------------------
// DEMO STORAGE HELPERS
// ------------------------------------------

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function dateOffset(offset) {
  const date = new Date()
  date.setDate(date.getDate() + offset)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function sampleBookings() {
  return [
    {
      id: 1,
      customerId: 1,
      ref: 'VR-1002451',
      customer: 'Ayesha Khan',
      phone: '03001234567',
      vehicleId: 1,
      vehicle: 'Toyota Corolla',
      pickup: dateOffset(1),
      returnDate: dateOffset(4),
      days: 3,
      amount: 19500,
      deposit: 13000,
      status: 'Confirmed',
    },
    {
      id: 2,
      customerId: 2,
      ref: 'VR-1002452',
      customer: 'Ahmed Ali',
      phone: '03111234567',
      vehicleId: 2,
      vehicle: 'Honda Civic',
      pickup: dateOffset(3),
      returnDate: dateOffset(6),
      days: 3,
      amount: 25500,
      deposit: 17000,
      status: 'Pending',
    },
    {
      id: 3,
      customerId: 3,
      ref: 'VR-1002453',
      customer: 'Sara Ahmed',
      phone: '03211234567',
      vehicleId: 3,
      vehicle: 'Toyota Fortuner',
      pickup: dateOffset(-1),
      returnDate: dateOffset(1),
      days: 2,
      amount: 30000,
      deposit: 30000,
      status: 'Active',
    },
  ]
}

function money(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`
}

function displayDate(value) {
  if (!value) return '—'

  return new Date(`${value}T00:00:00`).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

function datesOverlap(startA, endA, startB, endB) {
  return startA < endB && startB < endA
}

// ------------------------------------------
// MAIN APPLICATION
// ------------------------------------------

function App() {
  const [screen, setScreen] = useState('home')

  const [vehicles, setVehicles] = useState(() =>
    readStorage('vr_vehicles', starterVehicles),
  )

  const [bookings, setBookings] = useState(() =>
    readStorage('vr_bookings', sampleBookings()),
  )

  const [customers, setCustomers] = useState(() =>
    readStorage('vr_customers', sampleCustomers),
  )

  const [user, setUser] = useState(() =>
    readStorage('vr_demo_user', null),
  )

  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [bookingDates, setBookingDates] = useState(null)

  useEffect(() => {
    localStorage.setItem('vr_vehicles', JSON.stringify(vehicles))
  }, [vehicles])

  useEffect(() => {
    localStorage.setItem('vr_bookings', JSON.stringify(bookings))
  }, [bookings])

  useEffect(() => {
    localStorage.setItem('vr_customers', JSON.stringify(customers))
  }, [customers])

  useEffect(() => {
    if (user) {
      localStorage.setItem('vr_demo_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('vr_demo_user')
    }
  }, [user])

  function openBooking(vehicle, dates) {
    setSelectedVehicle(vehicle)
    setBookingDates(dates)
  }

  function submitBooking(record) {
    let linkedCustomer = customers.find((item) => item.phone === record.phone)

    if (!linkedCustomer) {
      linkedCustomer = {
        id: Date.now() + 1,
        customerCode: `CUS-${Date.now().toString().slice(-6)}`,
        name: record.customer,
        phone: record.phone,
        email: '',
        cnic: '',
        address: '',
        joinedOn: dateOffset(0),
      }
      setCustomers((previous) => [linkedCustomer, ...previous])
    }

    setBookings((previous) => [
      { ...record, customerId: linkedCustomer.id },
      ...previous,
    ])
  }

  function login(account) {
    setUser(account)
    setScreen('dashboard')
  }

  function logout() {
    setUser(null)
    setScreen('home')
  }

  function updateBookingStatus(id, newStatus) {
    if (newStatus === 'Confirmed') {
      const currentBooking = bookings.find((item) => item.id === id)

      if (currentBooking) {
        const conflict = bookings.some((other) => {
          if (other.id === id) return false
          if (other.vehicleId !== currentBooking.vehicleId) return false
          if (!['Confirmed', 'Active'].includes(other.status)) return false

          return datesOverlap(
            currentBooking.pickup,
            currentBooking.returnDate,
            other.pickup,
            other.returnDate,
          )
        })

        if (conflict) {
          window.alert(
            'This vehicle already has a confirmed or active booking during the requested dates.',
          )
          return
        }
      }
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item,
      ),
    )
  }

  function saveVehicle(vehicleData) {
    const duplicate = vehicles.some(
      (item) =>
        item.registration.toUpperCase() ===
          vehicleData.registration.toUpperCase() &&
        item.id !== vehicleData.id,
    )

    if (duplicate) {
      return 'This registration number already exists.'
    }

    if (!vehicleData.name.trim() || !vehicleData.registration.trim()) {
      return 'Vehicle name and registration are required.'
    }

    if (Number(vehicleData.dailyRate) < 0) {
      return 'Daily rental rate cannot be negative.'
    }

    if (vehicleData.id) {
      setVehicles((previous) =>
        previous.map((item) =>
          item.id === vehicleData.id ? vehicleData : item,
        ),
      )
    } else {
      setVehicles((previous) => [
        {
          ...vehicleData,
          id: Date.now(),
        },
        ...previous,
      ])
    }

    return null
  }

  function deleteVehicle(id) {
    const hasHistory = bookings.some((item) => item.vehicleId === id)

    if (hasHistory) {
      window.alert(
        'This vehicle has booking records. It cannot be deleted because its history must be preserved.',
      )
      return
    }

    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      setVehicles((previous) => previous.filter((item) => item.id !== id))
    }
  }

  function saveCustomer(customerData) {
    const name = customerData.name.trim()
    const phone = customerData.phone.trim()
    const cnic = customerData.cnic.trim()
    const email = customerData.email.trim().toLowerCase()

    if (!name) return 'Please enter the customer name.'
    if (!/^03\d{9}$/.test(phone)) {
      return 'Enter a valid Pakistani mobile number, e.g. 03001234567.'
    }
    if (cnic && !/^\d{5}-\d{7}-\d$/.test(cnic)) {
      return 'Enter CNIC in the format 35202-1234567-8.'
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Enter a valid email address.'
    }

    const duplicatePhone = customers.some(
      (item) => item.phone === phone && item.id !== customerData.id,
    )
    if (duplicatePhone) return 'This mobile number is already registered.'

    const duplicateCnic = cnic && customers.some(
      (item) => item.cnic === cnic && item.id !== customerData.id,
    )
    if (duplicateCnic) return 'This CNIC is already registered.'

    const duplicateEmail = email && customers.some(
      (item) => item.email?.toLowerCase() === email && item.id !== customerData.id,
    )
    if (duplicateEmail) return 'This email address is already registered.'

    if (customerData.id) {
      setCustomers((previous) =>
        previous.map((item) =>
          item.id === customerData.id
            ? { ...item, ...customerData, name, phone, cnic, email }
            : item,
        ),
      )
    } else {
      const id = Date.now()
      setCustomers((previous) => [
        {
          ...customerData,
          id,
          customerCode: `CUS-${String(id).slice(-6)}`,
          name,
          phone,
          cnic,
          email,
          joinedOn: dateOffset(0),
        },
        ...previous,
      ])
    }

    return null
  }

  function deleteCustomer(id) {
    const customer = customers.find((item) => item.id === id)
    if (!customer) return

    const hasHistory = bookings.some(
      (item) => item.customerId === id || item.phone === customer.phone,
    )

    if (hasHistory) {
      window.alert(
        'This customer has booking history. The record cannot be deleted so rental history is preserved.',
      )
      return
    }

    if (window.confirm(`Delete the customer record for ${customer.name}?`)) {
      setCustomers((previous) => previous.filter((item) => item.id !== id))
    }
  }

  if (screen === 'login') {
    return (
      <LoginPage
        onLogin={login}
        onBack={() => setScreen('home')}
      />
    )
  }

  if (['dashboard', 'bookings', 'vehicles', 'customers'].includes(screen)) {
    if (!user) {
      return (
        <LoginPage
          onLogin={login}
          onBack={() => setScreen('home')}
        />
      )
    }

    return (
      <OfficeApp
        screen={screen}
        setScreen={setScreen}
        user={user}
        onLogout={logout}
        vehicles={vehicles}
        bookings={bookings}
        onBookingStatus={updateBookingStatus}
        onSaveVehicle={saveVehicle}
        onDeleteVehicle={deleteVehicle}
        customers={customers}
        onSaveCustomer={saveCustomer}
        onDeleteCustomer={deleteCustomer}
      />
    )
  }

  return (
    <>
      <CustomerHome
        vehicles={vehicles}
        onOffice={() => setScreen(user ? 'dashboard' : 'login')}
        onBook={openBooking}
      />

      {selectedVehicle && (
        <BookingModal
          key={selectedVehicle.id}
          vehicle={selectedVehicle}
          initialDates={bookingDates}
          onClose={() => setSelectedVehicle(null)}
          onSubmit={submitBooking}
        />
      )}
    </>
  )
}

// ------------------------------------------
// CUSTOMER WEBSITE
// ------------------------------------------

function CustomerHome({ vehicles, onOffice, onBook }) {
  const [category, setCategory] = useState('All Vehicles')
  const [search, setSearch] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [location, setLocation] = useState('Lahore')
  const [appliedDates, setAppliedDates] = useState(false)
  const [searchError, setSearchError] = useState('')

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesCategory =
        category === 'All Vehicles' || vehicle.type === category

      const matchesSearch =
        vehicle.name.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.type.toLowerCase().includes(search.toLowerCase())

      return (
        matchesCategory &&
        matchesSearch &&
        vehicle.status === 'Available'
      )
    })
  }, [vehicles, category, search])

  function handleSearch(event) {
    event.preventDefault()

    if (!pickupDate || !returnDate) {
      setSearchError('Please select pickup and return dates.')
      return
    }

    if (returnDate <= pickupDate) {
      setSearchError('Return date must be after pickup date.')
      return
    }

    setSearchError('')
    setAppliedDates(true)

    document
      .getElementById('vehicles')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <div className="announcement">
        <span>✦</span> Your journey starts here. Find your perfect ride with VehicleRent.
      </div>

      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">V</span>
          <span>
            Vehicle<span>Rent</span>
            <small>DRIVE YOUR WAY</small>
          </span>
        </a>

        <nav className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#vehicles">Find a vehicle</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <button className="office-link" onClick={onOffice}>
          Office portal ↗
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              THE FREEDOM TO EXPLORE
            </div>

            <h1>
              Find the right car.
              <br />
              <span>Enjoy the journey.</span>
            </h1>

            <p>
              Discover a better way to travel. Choose your vehicle,
              select your dates and let us take care of the rest.
            </p>

            <a href="#vehicles" className="hero-button">
              Explore vehicles <span>→</span>
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-dot"></span>
            YOUR JOURNEY, YOUR RULES
          </div>
        </section>

        <section className="search-section">
          <form className="search-panel" onSubmit={handleSearch}>
            <div className="search-field location-field">
              <label htmlFor="location">PICKUP LOCATION</label>
              <div className="field-input">
                <span className="field-icon">⌖</span>
                <input
                  id="location"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Enter city"
                  required
                />
              </div>
            </div>

            <div className="search-field">
              <label htmlFor="pickup">PICKUP DATE</label>
              <div className="field-input">
                <span className="field-icon">▦</span>
                <input
                  id="pickup"
                  type="date"
                  min={dateOffset(0)}
                  value={pickupDate}
                  onChange={(event) => setPickupDate(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="search-field">
              <label htmlFor="return">RETURN DATE</label>
              <div className="field-input">
                <span className="field-icon">▦</span>
                <input
                  id="return"
                  type="date"
                  min={pickupDate || dateOffset(0)}
                  value={returnDate}
                  onChange={(event) => setReturnDate(event.target.value)}
                  required
                />
              </div>
            </div>

            <button className="search-button" type="submit">
              Search cars <span>→</span>
            </button>
          </form>

          {searchError && <p className="search-error">{searchError}</p>}
        </section>

        <section className="benefits">
          {[
            ['✓', 'Easy booking', 'Simple reservation process'],
            ['◇', 'Quality vehicles', 'Comfortable and reliable cars'],
            ['♡', 'Customer first', 'Support when you need it'],
            ['₨', 'Clear pricing', 'Know your rental costs upfront'],
          ].map(([icon, title, detail]) => (
            <div className="benefit" key={title}>
              <span className="benefit-icon">{icon}</span>
              <div>
                <strong>{title}</strong>
                <small>{detail}</small>
              </div>
            </div>
          ))}
        </section>

        <section className="vehicles-section" id="vehicles">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">
                <span className="eyebrow-line"></span>
                OUR FLEET
              </div>
              <h2>Find your perfect ride</h2>
              <p>Choose from our selection of comfortable and reliable vehicles.</p>
            </div>

            <span className="vehicle-count">
              {filteredVehicles.length} vehicles available
            </span>
          </div>

          {appliedDates && (
            <div className="date-notice">
              ✓ Showing vehicles for {displayDate(pickupDate)} to {displayDate(returnDate)}
              {' · '}{location}
            </div>
          )}

          <div className="vehicle-toolbar">
            <div className="category-filters">
              {['All Vehicles', 'Sedan', 'SUV', 'Hatchback'].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`category-button ${category === item ? 'selected' : ''}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              className="vehicle-search"
              type="search"
              placeholder="Search vehicles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search vehicles"
            />
          </div>

          <div className="vehicle-grid">
            {filteredVehicles.map((vehicle) => (
              <article className="vehicle-card" key={vehicle.id}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={vehicle.name} />
                  <span className="available-badge">
                    <span></span> Available
                  </span>
                  <span className="vehicle-type">{vehicle.type}</span>
                </div>

                <div className="vehicle-info">
                  <div className="vehicle-title-row">
                    <div>
                      <h3>{vehicle.name}</h3>
                      <p>{vehicle.year} model</p>
                    </div>
                    <span className="vehicle-rating">★ 4.9</span>
                  </div>

                  <p className="vehicle-description">
                    {vehicle.seats} seats · {vehicle.transmission} · {vehicle.fuel}
                  </p>

                  <div className="vehicle-card-footer">
                    <div className="vehicle-price">
                      <strong>{money(vehicle.dailyRate)}</strong>
                      <span>/ day</span>
                    </div>

                    <button
                      className="book-button"
                      onClick={() =>
                        onBook(vehicle, { pickup: pickupDate, returnDate })
                      }
                    >
                      Book now →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredVehicles.length === 0 && (
            <div className="empty-state">
              <h3>No vehicles found</h3>
              <p>Try a different vehicle category or search term.</p>
              <button
                onClick={() => {
                  setCategory('All Vehicles')
                  setSearch('')
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow dark-eyebrow">
            <span className="eyebrow-line"></span>
            SIMPLE BY DESIGN
          </div>
          <h2>Your next journey in three steps</h2>

          <div className="steps-grid">
            {[
              ['01', 'Choose your vehicle', 'Browse our vehicles and find the one that suits your journey.'],
              ['02', 'Send a request', 'Choose your rental dates and provide your contact information.'],
              ['03', 'Confirm your booking', 'Our rental team reviews your request and confirms availability.'],
            ].map(([number, title, detail]) => (
              <div className="step" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="office-preview">
          <div>
            <span>FOR RENTAL BUSINESS TEAMS</span>
            <h2>Manage your fleet with confidence.</h2>
            <p>
              Manage vehicles, bookings and rental information in one place.
            </p>
          </div>
          <button className="hero-button" onClick={onOffice}>
            Open office portal →
          </button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">V</span>
          <span>
            Vehicle<span>Rent</span>
            <small>DRIVE YOUR WAY</small>
          </span>
        </a>
        <p>© 2026 VehicleRent. Vehicle Rental Management System.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

// ------------------------------------------
// BOOKING REQUEST MODAL
// ------------------------------------------

function BookingModal({ vehicle, initialDates, onClose, onSubmit }) {
  const [customer, setCustomer] = useState('')
  const [phone, setPhone] = useState('')
  const [pickup, setPickup] = useState(initialDates?.pickup || '')
  const [returnDate, setReturnDate] = useState(initialDates?.returnDate || '')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  const difference =
    pickup && returnDate
      ? Math.ceil(
          (new Date(`${returnDate}T00:00:00`) -
            new Date(`${pickup}T00:00:00`)) /
            86400000,
        )
      : 1

  const days = Math.max(1, difference)
  const rental = days * Number(vehicle.dailyRate)
  const deposit = Number(vehicle.dailyRate) * 2

  function handleSubmit(event) {
    event.preventDefault()

    if (returnDate <= pickup || !pickup || !returnDate) {
      setError('Return date must be after pickup date.')
      return
    }

    if (!/^03\d{9}$/.test(phone.trim())) {
      setError('Enter a valid Pakistani mobile number, e.g. 03001234567.')
      return
    }

    if (!customer.trim()) {
      setError('Please enter your full name.')
      return
    }

    const ref = `VR-${Date.now().toString().slice(-7)}`

    onSubmit({
      id: Date.now(),
      ref,
      customer: customer.trim(),
      phone: phone.trim(),
      vehicleId: vehicle.id,
      vehicle: vehicle.name,
      pickup,
      returnDate,
      days,
      amount: rental,
      deposit,
      status: 'Pending',
    })

    setError('')
    setReference(ref)
  }

  return (
    <div className="modal-overlay" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="booking-modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose}>×</button>

        {reference ? (
          <div className="booking-success">
            <div className="success-icon">✓</div>
            <div className="eyebrow dark-eyebrow">REQUEST SUBMITTED</div>
            <h2>Your booking request is ready!</h2>
            <p>
              Thank you, {customer}. Your request has been added to the
              office booking management screen.
            </p>

            <div className="reference-box">
              <span>BOOKING REFERENCE</span>
              <strong>{reference}</strong>
            </div>

            <p className="prototype-note">
              Prototype demonstration only. No real payment or reservation
              has been processed.
            </p>

            <button className="search-button modal-done" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-line"></span>
              BOOK YOUR VEHICLE
            </div>

            <h2>{vehicle.name}</h2>
            <p className="modal-subtitle">
              Enter your details to submit a booking request.
            </p>

            <form className="booking-form" onSubmit={handleSubmit}>
              <label htmlFor="customer-name">Full name</label>
              <input
                id="customer-name"
                value={customer}
                onChange={(event) => setCustomer(event.target.value)}
                placeholder="Your full name"
                required
              />

              <label htmlFor="customer-phone">Mobile number</label>
              <input
                id="customer-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="03001234567"
                required
              />

              <div className="modal-date-grid">
                <div>
                  <label htmlFor="modal-pickup">Pickup date</label>
                  <input
                    id="modal-pickup"
                    type="date"
                    min={dateOffset(0)}
                    value={pickup}
                    onChange={(event) => setPickup(event.target.value)}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="modal-return">Return date</label>
                  <input
                    id="modal-return"
                    type="date"
                    min={pickup || dateOffset(0)}
                    value={returnDate}
                    onChange={(event) => setReturnDate(event.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="price-summary">
                <div>
                  <span>{money(vehicle.dailyRate)} × {days} days</span>
                  <strong>{money(rental)}</strong>
                </div>
                <div>
                  <span>Refundable deposit</span>
                  <strong>{money(deposit)}</strong>
                </div>
                <div className="summary-total">
                  <span>Estimated amount including deposit</span>
                  <strong>{money(rental + deposit)}</strong>
                </div>
              </div>

              {error && <p className="booking-error">{error}</p>}

              <button className="search-button submit-booking" type="submit">
                Submit booking request →
              </button>

              <p className="prototype-note">
                This is a prototype. No payment will be collected.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

// ------------------------------------------
// LOGIN PAGE
// ------------------------------------------

function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState('owner@vehiclerent.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')

  function handleLogin(event) {
    event.preventDefault()

    if (
      email === 'owner@vehiclerent.com' &&
      password === 'demo123'
    ) {
      onLogin({
        name: 'VehicleRent Owner',
        email,
        role: 'Owner',
      })
      return
    }

    if (
      email === 'staff@vehiclerent.com' &&
      password === 'demo123'
    ) {
      onLogin({
        name: 'Rental Staff',
        email,
        role: 'Staff',
      })
      return
    }

    setError('Incorrect demo email or password. Use one of the demo accounts below.')
  }

  function useAccount(account) {
    setEmail(account)
    setPassword('demo123')
    setError('')
  }

  return (
    <div className="login-page">
      <button className="back-home" onClick={onBack}>← Customer website</button>

      <div className="login-card">
        <a className="brand login-brand" href="#login">
          <span className="brand-icon">V</span>
          <span>
            Vehicle<span>Rent</span>
            <small>OFFICE PORTAL</small>
          </span>
        </a>

        <div className="login-heading">
          <span>WELCOME BACK</span>
          <h1>Sign in to your account</h1>
          <p>Access your rental business workspace.</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button className="search-button login-submit" type="submit">
            Sign in →
          </button>
        </form>

        <div className="demo-accounts">
          <strong>Prototype demo accounts</strong>
          <p>Password for both accounts: <b>demo123</b></p>

          <button onClick={() => useAccount('owner@vehiclerent.com')}>
            <span>Owner account</span>
            <small>Full management access</small>
          </button>

          <button onClick={() => useAccount('staff@vehiclerent.com')}>
            <span>Staff account</span>
            <small>Booking and view access</small>
          </button>
        </div>

        <p className="prototype-note">
          Demonstration login only. Real authentication will be added with Supabase.
        </p>
      </div>
    </div>
  )
}

// ------------------------------------------
// OFFICE APPLICATION LAYOUT
// ------------------------------------------

function OfficeApp({
  screen,
  setScreen,
  user,
  onLogout,
  vehicles,
  bookings,
  onBookingStatus,
  onSaveVehicle,
  onDeleteVehicle,
  customers,
  onSaveCustomer,
  onDeleteCustomer,
}) {
  const navItems = [
    { id: 'dashboard', icon: '▦', label: 'Dashboard' },
    { id: 'bookings', icon: '▤', label: 'Bookings' },
    { id: 'vehicles', icon: '▣', label: 'Vehicles' },
    { id: 'customers', icon: '♙', label: 'Customers' },
  ]

  return (
    <div className="office-app">
      <aside className="office-sidebar">
        <a className="brand office-brand" href="#office">
          <span className="brand-icon">V</span>
          <span>
            Vehicle<span>Rent</span>
            <small>MANAGEMENT</small>
          </span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="office-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={screen === item.id ? 'nav-selected' : ''}
              onClick={() => setScreen(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user.name.slice(0, 1)}
            </div>
            <div>
              <strong>{user.name}</strong>
              <small>{user.role}</small>
            </div>
          </div>

          <button className="sidebar-logout" onClick={onLogout}>
            ↪ Sign out
          </button>
        </div>
      </aside>

      <main className="office-main">
        <header className="office-topbar">
          <div>
            <span className="office-breadcrumb">VEHICLERENT / OFFICE</span>
            <p>Rental Management Workspace</p>
          </div>

          <div className="office-top-actions">
            <span className="user-role-tag">{user.role} account</span>
            <button onClick={() => setScreen('home')} className="customer-site-link">
              Customer website ↗
            </button>
          </div>
        </header>

        {screen === 'dashboard' && (
          <DashboardPage
            user={user}
            vehicles={vehicles}
            bookings={bookings}
            onNavigate={setScreen}
          />
        )}

        {screen === 'bookings' && (
          <BookingsPage
            bookings={bookings}
            onStatusChange={onBookingStatus}
          />
        )}

        {screen === 'vehicles' && (
          <VehiclesPage
            vehicles={vehicles}
            bookings={bookings}
            user={user}
            onSave={onSaveVehicle}
            onDelete={onDeleteVehicle}
          />
        )}

        {screen === 'customers' && (
          <CustomersPage
            customers={customers}
            bookings={bookings}
            onSave={onSaveCustomer}
            onDelete={onDeleteCustomer}
          />
        )}
      </main>
    </div>
  )
}

// ------------------------------------------
// DASHBOARD SCREEN
// ------------------------------------------

function DashboardPage({ user, vehicles, bookings, onNavigate }) {
  const available = vehicles.filter((item) => item.status === 'Available').length
  const maintenance = vehicles.filter((item) => item.status === 'Under Maintenance').length
  const pending = bookings.filter((item) => item.status === 'Pending').length
  const active = bookings.filter((item) => item.status === 'Active').length

  const pipeline = ['Pending', 'Confirmed', 'Active', 'Completed'].map((status) => ({
    status,
    count: bookings.filter((item) => item.status === status).length,
  }))

  const maxCount = Math.max(1, ...pipeline.map((item) => item.count))

  const upcoming = bookings
    .filter((item) => ['Confirmed', 'Active'].includes(item.status))
    .sort((a, b) => a.returnDate.localeCompare(b.returnDate))
    .slice(0, 5)

  return (
    <div className="office-content">
      <div className="office-page-head">
        <div>
          <span className="page-kicker">OVERVIEW</span>
          <h1>Good day, {user.name.split(' ')[0]}.</h1>
          <p>Here is what's happening with your rental business.</p>
        </div>

        <span className="today-label">
          {new Date().toLocaleDateString('en-PK', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          })}
        </span>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Total vehicles"
          number={vehicles.length}
          icon="▣"
          detail="In your fleet"
          color="blue"
        />
        <StatCard
          label="Available vehicles"
          number={available}
          icon="✓"
          detail="Ready for booking"
          color="green"
        />
        <StatCard
          label="Active rentals"
          number={active}
          icon="↗"
          detail="Currently on rent"
          color="purple"
        />
        <StatCard
          label="Pending requests"
          number={pending}
          icon="◷"
          detail="Awaiting confirmation"
          color="orange"
        />
      </div>

      <div className="dashboard-columns">
        <section className="office-panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <h2>Booking overview</h2>
              <p>Requests by booking status</p>
            </div>
            <button onClick={() => onNavigate('bookings')}>View all →</button>
          </div>

          <div className="pipeline-list">
            {pipeline.map((item) => (
              <div className="pipeline-item" key={item.status}>
                <div className="pipeline-label">
                  <span>{item.status}</span>
                  <strong>{item.count}</strong>
                </div>
                <div className="pipeline-track">
                  <div
                    className={`pipeline-fill ${statusClass(item.status)}`}
                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="panel-footnote">
            <span>●</span> {maintenance} vehicle(s) currently under maintenance
          </div>
        </section>

        <section className="office-panel quick-actions">
          <div className="panel-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Common office activities</p>
            </div>
          </div>

          <button onClick={() => onNavigate('bookings')}>
            <span className="action-icon">▤</span>
            <span><strong>Manage bookings</strong><small>Review and confirm requests</small></span>
            <b>→</b>
          </button>

          <button onClick={() => onNavigate('vehicles')}>
            <span className="action-icon">▣</span>
            <span><strong>View vehicle fleet</strong><small>Check rates and vehicle status</small></span>
            <b>→</b>
          </button>

          <button onClick={() => onNavigate('customers')}>
            <span className="action-icon">♙</span>
            <span><strong>Manage customers</strong><small>View customer records and history</small></span>
            <b>→</b>
          </button>
        </section>
      </div>

      <section className="office-panel upcoming-panel">
        <div className="panel-heading">
          <div>
            <h2>Upcoming returns</h2>
            <p>Vehicles expected back from customers</p>
          </div>
          <button onClick={() => onNavigate('bookings')}>All bookings →</button>
        </div>

        {upcoming.length === 0 ? (
          <p className="empty-table">No upcoming returns at the moment.</p>
        ) : (
          <div className="table-scroll">
            <table className="office-table">
              <thead>
                <tr>
                  <th>BOOKING REF.</th>
                  <th>CUSTOMER</th>
                  <th>VEHICLE</th>
                  <th>RETURN DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {upcoming.map((item) => (
                  <tr key={item.id}>
                    <td className="ref-cell">{item.ref}</td>
                    <td>{item.customer}</td>
                    <td>{item.vehicle}</td>
                    <td>{displayDate(item.returnDate)}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, number, icon, detail, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <span>{label}</span>
      <strong>{number}</strong>
      <small>{detail}</small>
    </div>
  )
}

// ------------------------------------------
// BOOKINGS SCREEN
// ------------------------------------------

function BookingsPage({ bookings, onStatusChange }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = bookings.filter((item) => {
    const matchesSearch =
      item.ref.toLowerCase().includes(search.toLowerCase()) ||
      item.customer.toLowerCase().includes(search.toLowerCase()) ||
      item.vehicle.toLowerCase().includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || item.status === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="office-content">
      <div className="office-page-head">
        <div>
          <span className="page-kicker">RENTAL OPERATIONS</span>
          <h1>Bookings</h1>
          <p>Review customer requests and manage vehicle reservations.</p>
        </div>
        <span className="record-count">{bookings.length} total records</span>
      </div>

      <section className="office-panel bookings-panel">
        <div className="booking-toolbar">
          <input
            type="search"
            placeholder="Search by reference, customer or vehicle..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            {['All', 'Pending', 'Confirmed', 'Active', 'Completed', 'Cancelled'].map((item) => (
              <option key={item} value={item}>{item} bookings</option>
            ))}
          </select>
        </div>

        <div className="table-scroll">
          <table className="office-table">
            <thead>
              <tr>
                <th>REFERENCE</th>
                <th>CUSTOMER</th>
                <th>VEHICLE</th>
                <th>RENTAL PERIOD</th>
                <th>RENTAL CHARGE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="ref-cell">{item.ref}</td>
                  <td>
                    <strong className="table-main">{item.customer}</strong>
                    <small className="table-sub">{item.phone}</small>
                  </td>
                  <td>{item.vehicle}</td>
                  <td>
                    <strong className="table-main">{displayDate(item.pickup)}</strong>
                    <small className="table-sub">to {displayDate(item.returnDate)}</small>
                  </td>
                  <td>{money(item.amount)}</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td>
                    <div className="table-actions">
                      {item.status === 'Pending' && (
                        <>
                          <button
                            className="action-confirm"
                            onClick={() => onStatusChange(item.id, 'Confirmed')}
                          >
                            Confirm
                          </button>
                          <button
                            className="action-cancel"
                            onClick={() => onStatusChange(item.id, 'Cancelled')}
                          >
                            Cancel
                          </button>
                        </>
                      )}

                      {item.status === 'Confirmed' && (
                        <button
                          className="action-confirm"
                          onClick={() => onStatusChange(item.id, 'Active')}
                        >
                          Start rental
                        </button>
                      )}

                      {item.status === 'Active' && (
                        <button
                          className="action-confirm"
                          onClick={() => onStatusChange(item.id, 'Completed')}
                        >
                          Complete
                        </button>
                      )}

                      {['Completed', 'Cancelled'].includes(item.status) && (
                        <span className="finished-label">No action</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="empty-table">
            No bookings match your search.
          </div>
        )}
      </section>

      <p className="prototype-note page-note">
        Prototype data is stored in this browser. Booking actions are demonstrations;
        actual database integration will be added later.
      </p>
    </div>
  )
}

// ------------------------------------------
// VEHICLES SCREEN
// ------------------------------------------

function VehiclesPage({ vehicles, bookings, user, onSave, onDelete }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)

  const filtered = vehicles.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.registration.toLowerCase().includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || item.status === filter

    return matchesSearch && matchesFilter
  })

  function openNewVehicle() {
    setEditing(null)
    setShowForm(true)
  }

  function openEditVehicle(vehicle) {
    setEditing(vehicle)
    setShowForm(true)
  }

  function saveForm(data) {
    const error = onSave(data)

    if (error) {
      return error
    }

    setShowForm(false)
    setEditing(null)
    return null
  }

  return (
    <div className="office-content">
      <div className="office-page-head">
        <div>
          <span className="page-kicker">FLEET MANAGEMENT</span>
          <h1>Vehicles</h1>
          <p>Manage vehicle information, rental rates and availability.</p>
        </div>

        {user.role === 'Owner' && (
          <button className="primary-office-button" onClick={openNewVehicle}>
            + Add vehicle
          </button>
        )}
      </div>

      <section className="office-panel vehicle-management-panel">
        <div className="booking-toolbar">
          <input
            type="search"
            placeholder="Search by vehicle name or registration..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            {['All', 'Available', 'Reserved', 'Rented', 'Under Maintenance', 'Unavailable'].map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All statuses' : item}
              </option>
            ))}
          </select>
        </div>

        <div className="table-scroll">
          <table className="office-table">
            <thead>
              <tr>
                <th>VEHICLE</th>
                <th>REGISTRATION</th>
                <th>TYPE</th>
                <th>DAILY RATE</th>
                <th>STATUS</th>
                <th>MANAGEMENT</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="vehicle-table-name">
                      <img src={item.image} alt="" />
                      <span>
                        <strong className="table-main">{item.name}</strong>
                        <small className="table-sub">{item.year} model</small>
                      </span>
                    </div>
                  </td>
                  <td><span className="registration-plate">{item.registration}</span></td>
                  <td>{item.type}</td>
                  <td>{money(item.dailyRate)}</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td>
                    {user.role === 'Owner' ? (
                      <div className="table-actions">
                        <button
                          className="action-edit"
                          onClick={() => openEditVehicle(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-cancel"
                          onClick={() => onDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    ) : (
                      <span className="finished-label">View only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="empty-table">No vehicles found.</div>
        )}
      </section>

      <p className="prototype-note page-note">
        {user.role === 'Owner'
          ? 'Owner access: add, edit and delete eligible vehicle records.'
          : 'Staff access: vehicle records are read-only in this prototype.'}
      </p>

      {showForm && (
        <VehicleForm
          vehicle={editing}
          onSave={saveForm}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

// ------------------------------------------
// VEHICLE ADD / EDIT FORM
// ------------------------------------------

function VehicleForm({ vehicle, onSave, onClose }) {
  const [form, setForm] = useState({
    id: vehicle?.id || null,
    name: vehicle?.name || '',
    registration: vehicle?.registration || '',
    type: vehicle?.type || 'Sedan',
    year: vehicle?.year || new Date().getFullYear(),
    seats: vehicle?.seats || 5,
    transmission: vehicle?.transmission || 'Automatic',
    fuel: vehicle?.fuel || 'Petrol',
    dailyRate: vehicle?.dailyRate ?? '',
    status: vehicle?.status || 'Available',
    image:
      vehicle?.image ||
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',
  })

  const [error, setError] = useState('')

  function changeField(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (Number(form.dailyRate) < 0 || form.dailyRate === '') {
      setError('Please enter a valid non-negative daily rate.')
      return
    }

    if (!/^[A-Z]{2,3}-\d{3,5}$/i.test(form.registration.trim())) {
      setError('Use a registration format such as LEA-1234.')
      return
    }

    const result = onSave({
      ...form,
      name: form.name.trim(),
      registration: form.registration.trim().toUpperCase(),
      dailyRate: Number(form.dailyRate),
      year: Number(form.year),
      seats: Number(form.seats),
    })

    if (result) {
      setError(result)
    }
  }

  return (
    <div className="modal-overlay">
      <div className="vehicle-form-modal">
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="eyebrow dark-eyebrow">
          <span className="eyebrow-line"></span>
          FLEET INFORMATION
        </div>

        <h2>{vehicle ? 'Edit vehicle' : 'Add a new vehicle'}</h2>
        <p className="modal-subtitle">
          Enter the vehicle details below.
        </p>

        <form className="vehicle-form" onSubmit={handleSubmit}>
          <label htmlFor="vehicle-name">Vehicle name</label>
          <input
            id="vehicle-name"
            name="name"
            value={form.name}
            onChange={changeField}
            placeholder="e.g. Toyota Corolla"
            required
          />

          <div className="form-two-columns">
            <div>
              <label htmlFor="vehicle-registration">Registration number</label>
              <input
                id="vehicle-registration"
                name="registration"
                value={form.registration}
                onChange={changeField}
                placeholder="LEA-1234"
                required
              />
            </div>

            <div>
              <label htmlFor="vehicle-type">Vehicle type</label>
              <select
                id="vehicle-type"
                name="type"
                value={form.type}
                onChange={changeField}
              >
                <option>Sedan</option>
                <option>SUV</option>
                <option>Hatchback</option>
              </select>
            </div>
          </div>

          <div className="form-two-columns">
            <div>
              <label htmlFor="vehicle-year">Model year</label>
              <input
                id="vehicle-year"
                name="year"
                type="number"
                min="2000"
                max="2035"
                value={form.year}
                onChange={changeField}
                required
              />
            </div>

            <div>
              <label htmlFor="vehicle-seats">Seats</label>
              <input
                id="vehicle-seats"
                name="seats"
                type="number"
                min="2"
                max="15"
                value={form.seats}
                onChange={changeField}
                required
              />
            </div>
          </div>

          <div className="form-two-columns">
            <div>
              <label htmlFor="vehicle-rate">Daily rate (PKR)</label>
              <input
                id="vehicle-rate"
                name="dailyRate"
                type="number"
                min="0"
                value={form.dailyRate}
                onChange={changeField}
                placeholder="6500"
                required
              />
            </div>

            <div>
              <label htmlFor="vehicle-status">Vehicle status</label>
              <select
                id="vehicle-status"
                name="status"
                value={form.status}
                onChange={changeField}
              >
                <option>Available</option>
                <option>Reserved</option>
                <option>Rented</option>
                <option>Under Maintenance</option>
                <option>Unavailable</option>
              </select>
            </div>
          </div>

          <div className="form-two-columns">
            <div>
              <label htmlFor="vehicle-transmission">Transmission</label>
              <select
                id="vehicle-transmission"
                name="transmission"
                value={form.transmission}
                onChange={changeField}
              >
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>

            <div>
              <label htmlFor="vehicle-fuel">Fuel</label>
              <select
                id="vehicle-fuel"
                name="fuel"
                value={form.fuel}
                onChange={changeField}
              >
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>
            </div>
          </div>

          {error && <p className="booking-error">{error}</p>}

          <div className="form-buttons">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="search-button">
              {vehicle ? 'Save changes' : 'Add vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ------------------------------------------
// CUSTOMER MANAGEMENT
// ------------------------------------------

function getCustomerBookings(customer, bookings) {
  return bookings
    .filter(
      (item) =>
        item.customerId === customer.id ||
        (!item.customerId && item.phone === customer.phone),
    )
    .sort((a, b) => b.pickup.localeCompare(a.pickup))
}

function CustomersPage({ customers, bookings, onSave, onDelete }) {
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const filteredCustomers = customers.filter((customer) => {
    const query = search.trim().toLowerCase()
    if (!query) return true

    return [
      customer.customerCode,
      customer.name,
      customer.phone,
      customer.email,
      customer.cnic,
    ].some((value) => String(value || '').toLowerCase().includes(query))
  })

  const customersWithBookings = customers.filter(
    (customer) => getCustomerBookings(customer, bookings).length > 0,
  ).length
  const totalCustomerBookings = customers.reduce(
    (total, customer) => total + getCustomerBookings(customer, bookings).length,
    0,
  )

  function openNewCustomer() {
    setEditing(null)
    setShowForm(true)
  }

  function openEditCustomer(customer) {
    setEditing(customer)
    setShowForm(true)
    setSelectedCustomer(null)
  }

  function saveForm(data) {
    const error = onSave(data)
    if (error) return error

    setShowForm(false)
    setEditing(null)
    return null
  }

  return (
    <div className="office-content">
      <div className="office-page-head">
        <div>
          <span className="page-kicker">CUSTOMER RELATIONSHIPS</span>
          <h1>Customers</h1>
          <p>Manage customer contact information and review their rental history.</p>
        </div>
        <button className="primary-office-button" onClick={openNewCustomer}>
          + Add customer
        </button>
      </div>

      <div className="stats-grid customer-stats-grid">
        <StatCard
          label="Total customers"
          number={customers.length}
          icon="♙"
          detail="Customer records in this prototype"
          color="blue"
        />
        <StatCard
          label="Customers with bookings"
          number={customersWithBookings}
          icon="▤"
          detail="Customers with rental history"
          color="green"
        />
        <StatCard
          label="Total booking records"
          number={totalCustomerBookings}
          icon="▦"
          detail="Linked to customer profiles"
          color="purple"
        />
        <StatCard
          label="Showing records"
          number={filteredCustomers.length}
          icon="⌕"
          detail="Based on your current search"
          color="orange"
        />
      </div>

      <section className="office-panel customer-management-panel">
        <div className="customer-toolbar">
          <div>
            <h2>Customer directory</h2>
            <p>Search by name, mobile number, email, CNIC or customer ID.</p>
          </div>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search customers..."
            aria-label="Search customers"
          />
        </div>

        <div className="table-scroll">
          <table className="office-table customer-table">
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>MOBILE NUMBER</th>
                <th>CNIC</th>
                <th>BOOKINGS</th>
                <th>LAST PICKUP</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => {
                const history = getCustomerBookings(customer, bookings)
                const lastBooking = history[0]

                return (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-table-person">
                        <span className="customer-avatar-small">
                          {customer.name.charAt(0).toUpperCase()}
                        </span>
                        <span>
                          <strong className="table-main">{customer.name}</strong>
                          <small className="table-sub">{customer.customerCode}</small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <strong className="table-main">{customer.phone}</strong>
                      <small className="table-sub">{customer.email || 'No email added'}</small>
                    </td>
                    <td>{customer.cnic || '—'}</td>
                    <td><span className="customer-booking-count">{history.length}</span></td>
                    <td>{lastBooking ? displayDate(lastBooking.pickup) : '—'}</td>
                    <td>
                      <div className="table-actions customer-actions">
                        <button className="action-edit" onClick={() => setSelectedCustomer(customer)}>
                          View
                        </button>
                        <button className="action-confirm" onClick={() => openEditCustomer(customer)}>
                          Edit
                        </button>
                        <button className="action-cancel" onClick={() => onDelete(customer.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="customer-empty-state">
            <strong>No customers found</strong>
            <p>Try another search term or add a new customer record.</p>
            <button className="secondary-button" onClick={() => setSearch('')}>
              Clear search
            </button>
          </div>
        )}
      </section>

      <p className="prototype-note page-note">
        Prototype demonstration: customer records are saved only in this browser. No database is connected.
      </p>

      {showForm && (
        <CustomerForm
          customer={editing}
          onSave={saveForm}
          onClose={() => setShowForm(false)}
        />
      )}

      {selectedCustomer && (
        <CustomerDetailsModal
          customer={selectedCustomer}
          bookings={getCustomerBookings(selectedCustomer, bookings)}
          onClose={() => setSelectedCustomer(null)}
          onEdit={() => openEditCustomer(selectedCustomer)}
        />
      )}
    </div>
  )
}

function CustomerForm({ customer, onSave, onClose }) {
  const [form, setForm] = useState({
    id: customer?.id || null,
    customerCode: customer?.customerCode || '',
    name: customer?.name || '',
    phone: customer?.phone || '',
    email: customer?.email || '',
    cnic: customer?.cnic || '',
    address: customer?.address || '',
    joinedOn: customer?.joinedOn || '',
  })
  const [error, setError] = useState('')

  function changeField(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const result = onSave(form)
    if (result) setError(result)
  }

  return (
    <div className="customer-modal-overlay" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="customer-modal-card customer-form-card" role="dialog" aria-modal="true" aria-labelledby="customer-form-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="eyebrow dark-eyebrow">
          <span className="eyebrow-line"></span>
          CUSTOMER INFORMATION
        </div>
        <h2 id="customer-form-title">{customer ? 'Edit customer' : 'Add a new customer'}</h2>
        <p className="modal-subtitle">Enter the customer's contact and identification details.</p>

        <form className="customer-form" onSubmit={handleSubmit}>
          <div className="customer-form-grid">
            <div className="customer-form-field customer-field-full">
              <label htmlFor="customer-full-name">Full name *</label>
              <input
                id="customer-full-name"
                name="name"
                value={form.name}
                onChange={changeField}
                placeholder="e.g. Ayesha Khan"
                required
              />
            </div>
            <div className="customer-form-field">
              <label htmlFor="customer-mobile">Mobile number *</label>
              <input
                id="customer-mobile"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={changeField}
                placeholder="03001234567"
                maxLength="11"
                required
              />
            </div>
            <div className="customer-form-field">
              <label htmlFor="customer-cnic">CNIC</label>
              <input
                id="customer-cnic"
                name="cnic"
                value={form.cnic}
                onChange={changeField}
                placeholder="35202-1234567-8"
              />
            </div>
            <div className="customer-form-field customer-field-full">
              <label htmlFor="customer-email">Email address</label>
              <input
                id="customer-email"
                name="email"
                type="email"
                value={form.email}
                onChange={changeField}
                placeholder="customer@example.com"
              />
            </div>
            <div className="customer-form-field customer-field-full">
              <label htmlFor="customer-address">Address</label>
              <textarea
                id="customer-address"
                name="address"
                rows="3"
                value={form.address}
                onChange={changeField}
                placeholder="Enter city or residential address"
              />
            </div>
          </div>

          {error && <p className="booking-error">{error}</p>}

          <div className="form-buttons">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-office-button">
              {customer ? 'Save changes' : 'Add customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function CustomerDetailsModal({ customer, bookings, onClose, onEdit }) {
  return (
    <div className="customer-modal-overlay" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div className="customer-modal-card customer-details-card" role="dialog" aria-modal="true" aria-labelledby="customer-details-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="customer-detail-heading">
          <span className="customer-avatar-large">{customer.name.charAt(0).toUpperCase()}</span>
          <div>
            <div className="eyebrow dark-eyebrow">CUSTOMER PROFILE</div>
            <h2 id="customer-details-title">{customer.name}</h2>
            <p>{customer.customerCode} · Joined {displayDate(customer.joinedOn)}</p>
          </div>
          <button className="primary-office-button customer-detail-edit" onClick={onEdit}>Edit profile</button>
        </div>

        <div className="customer-detail-grid">
          <div className="customer-detail-field">
            <span>MOBILE NUMBER</span>
            <strong>{customer.phone}</strong>
          </div>
          <div className="customer-detail-field">
            <span>CNIC</span>
            <strong>{customer.cnic || 'Not provided'}</strong>
          </div>
          <div className="customer-detail-field">
            <span>EMAIL ADDRESS</span>
            <strong>{customer.email || 'Not provided'}</strong>
          </div>
          <div className="customer-detail-field">
            <span>ADDRESS</span>
            <strong>{customer.address || 'Not provided'}</strong>
          </div>
        </div>

        <section className="customer-history-section">
          <div className="panel-heading">
            <div>
              <h2>Booking history</h2>
              <p>{bookings.length} booking record(s) linked to this customer</p>
            </div>
          </div>

          {bookings.length > 0 ? (
            <div className="table-scroll">
              <table className="office-table">
                <thead>
                  <tr>
                    <th>REFERENCE</th>
                    <th>VEHICLE</th>
                    <th>RENTAL PERIOD</th>
                    <th>RENTAL CHARGE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((item) => (
                    <tr key={item.id}>
                      <td className="ref-cell">{item.ref}</td>
                      <td>{item.vehicle}</td>
                      <td>
                        <strong className="table-main">{displayDate(item.pickup)}</strong>
                        <small className="table-sub">to {displayDate(item.returnDate)}</small>
                      </td>
                      <td>{money(item.amount)}</td>
                      <td><StatusBadge status={item.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="customer-empty-state customer-history-empty">
              <strong>No booking history yet</strong>
              <p>New reservations linked to this mobile number will appear here.</p>
            </div>
          )}
        </section>

        <div className="customer-modal-footer">
          <button className="secondary-button" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------
// SHARED STATUS BADGE
// ------------------------------------------

function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${statusClass(status)}`}>
      <span></span>
      {status}
    </span>
  )
}

export default App
