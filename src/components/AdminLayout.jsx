import AdminSidebar from './AdminSidebar'
import PropTypes from 'prop-types'

const AdminLayout = ({ children }) => {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}

AdminLayout.propTypes = {
  children: PropTypes.node.isRequired
}

export default AdminLayout 