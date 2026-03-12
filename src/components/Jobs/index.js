import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import FiltersGroup from '../FiltersGroup'
import JobCard from '../JobCard'
import ProfileDetails from '../ProfileDetails'

import './index.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

class Jobs extends Component {
  state = {
    jobsList: [],
    isLoading: true,
    isFailure: false,
    searchInput: '',
    activeEmployment: [],
    activeSalary: '',
    activeLocations: [],
  }

  componentDidMount() {
    this.getJobs()
  }

  changeSearchInput = value => {
    this.setState({searchInput: value})
  }

  changeEmployeeList = id => {
    this.setState(
      prev => ({
        activeEmployment: prev.activeEmployment.includes(id)
          ? prev.activeEmployment.filter(each => each !== id)
          : [...prev.activeEmployment, id],
      }),
      this.getJobs,
    )
  }

  changeSalary = id => {
    this.setState({activeSalary: id}, this.getJobs)
  }

  changeLocation = id => {
    this.setState(
      prev => ({
        activeLocations: prev.activeLocations.includes(id)
          ? prev.activeLocations.filter(each => each !== id)
          : [...prev.activeLocations, id],
      }),
      this.getJobs,
    )
  }

  getJobs = async () => {
    const {searchInput, activeEmployment, activeSalary, activeLocations} =
      this.state

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${activeEmployment.join(
      ',',
    )}&minimum_package=${activeSalary}&search=${searchInput}&location=${activeLocations.join(
      ',',
    )}`

    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    this.setState({isLoading: true, isFailure: false})

    const response = await fetch(apiUrl, options)

    if (!response.ok) {
      this.setState({isFailure: true, isLoading: false})
      return
    }

    const data = await response.json()

    const updatedJobs = data.jobs.map(each => ({
      id: each.id,
      title: each.title,
      rating: each.rating,
      companyLogoUrl: each.company_logo_url,
      location: each.location,
      employmentType: each.employment_type,
      packagePerAnnum: each.package_per_annum,
      jobDescription: each.job_description,
    }))

    this.setState({jobsList: updatedJobs, isLoading: false})
  }

  renderJobsList = () => {
    const {jobsList} = this.state

    if (jobsList.length === 0) {
      return (
        <div className="no-jobs">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }

    return (
      <ul className="jobs-list">
        {jobsList.map(each => (
          <JobCard key={each.id} jobData={each} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading, searchInput, isFailure} = this.state

    return (
      <>
        <Header />

        <div className="jobs-main-container">
          {/* LEFT SIDE */}
          <div className="sidebar">
            <ProfileDetails />

            <FiltersGroup
              searchInput={searchInput}
              changeSearchInput={this.changeSearchInput}
              getJobs={this.getJobs}
              employmentTypesList={employmentTypesList}
              salaryRangesList={salaryRangesList}
              changeEmployeeList={this.changeEmployeeList}
              changeSalary={this.changeSalary}
              changeLocation={this.changeLocation}
            />
          </div>

          {/* RIGHT SIDE */}
          <div className="jobs-content">
            <div className="search-bar">
              <input
                type="search"
                value={searchInput}
                onChange={e => this.changeSearchInput(e.target.value)}
              />
              <button data-testid="searchButton" onClick={this.getJobs}>
                🔍
              </button>
            </div>

            {isFailure ? (
              <div className="failure">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                  alt="failure view"
                />
                <h1>Oops! Something Went Wrong</h1>
                <p>We cannot seem to find the page you are looking for</p>
                <button onClick={this.getJobs}>Retry</button>
              </div>
            ) : isLoading ? (
              <div data-testid="loader">
                <Loader type="ThreeDots" />
              </div>
            ) : (
              this.renderJobsList()
            )}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
