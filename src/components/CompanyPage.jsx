import { useParams } from 'react-router-dom'
import { Container, Spinner, Alert } from 'react-bootstrap'
import { useGetJobsByCompanyQuery } from '../redux/jobsApi'
import JobRow from './JobRow'

const CompanyPage = () => {
  // Il nome dell'azienda arriva dall'URL: /company/:companyName
  const { companyName } = useParams()

  // RTK QUERY: una riga sostituisce useState + useEffect + fetch + try/catch.
  // Quando companyName cambia, rifà la richiesta da solo.
  const { data: jobs = [], isLoading, error } = useGetJobsByCompanyQuery(companyName)

  return (
    <Container>
      <h1 className="mb-3">Offerte di {companyName}</h1>
      {isLoading && <Spinner animation="border" variant="primary" />}
      {error && <Alert variant="danger">Errore nel recupero delle offerte</Alert>}
      {jobs.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </Container>
  )
}

export default CompanyPage
