import UserSidebar from './UserSidebar'
import PropTypes from 'prop-types'

const UserLayout = ({ children }) => {
  return (
    <div className="flex">
      <UserSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}

UserLayout.propTypes = {
  children: PropTypes.node.isRequired
}

export default UserLayout 