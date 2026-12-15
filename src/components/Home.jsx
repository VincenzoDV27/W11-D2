import { Container, Form, Spinner, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { searchJobs, setQuery } from '../redux/jobsSlice'
import JobRow from './JobRow'

const Home = () => {
  const dispatch = useDispatch()
  // LEGGO dalla fetta "jobs" dello store: niente più useState locali
  const { query, items, isLoading, error } = useSelector((state) => state.jobs)

  const handleSubmit = (e) => {
    e.preventDefault()
    // dispatch dell'action creator ASINCRONO: la fetch la fa il thunk
    dispatch(searchJobs(query))
  }

  return (
    <Container>
      <h1 className="mb-3">Cerca un lavoro da remoto</h1>
      <Form onSubmit={handleSubmit} className="mb-4">
        <Form.Control
          type="search"
          value={query}
          // dispatch dell'action creator SINCRONO
          onChange={(e) => dispatch(setQuery(e.target.value))}
          placeholder="es. front-end, react, designer... e premi Invio"
        />
      </Form>

      {isLoading && <Spinner animation="border" variant="primary" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {items.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </Container>
  )
}

export default Home
