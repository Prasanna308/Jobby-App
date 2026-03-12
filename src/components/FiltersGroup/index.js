import './index.css'

const locationsList = ['Hyderabad', 'Bangalore', 'Chennai', 'Delhi', 'Mumbai']

const FiltersGroup = props => {
  const {
    employmentTypesList,
    salaryRangesList,
    changeEmployeeList,
    changeSalary,
    changeLocation,
  } = props

  return (
    <div className="filters-group-container">
      {/* TYPE OF EMPLOYMENT */}
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="filter-list">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId}>
            <input
              type="checkbox"
              id={each.employmentTypeId}
              onChange={() => changeEmployeeList(each.employmentTypeId)}
            />
            <label htmlFor={each.employmentTypeId}>{each.label}</label>
          </li>
        ))}
      </ul>

      {/* SALARY RANGE */}
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="filter-list">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId}>
            <input
              type="radio"
              name="salary"
              id={each.salaryRangeId}
              onChange={() => changeSalary(each.salaryRangeId)}
            />
            <label htmlFor={each.salaryRangeId}>{each.label}</label>
          </li>
        ))}
      </ul>

      {/* LOCATION */}
      <h1 className="filter-heading">Location</h1>
      <ul className="filter-list">
        {locationsList.map(location => (
          <li key={location}>
            <input
              type="checkbox"
              id={location}
              onChange={() => changeLocation(location)}
            />
            <label htmlFor={location}>{location}</label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FiltersGroup
