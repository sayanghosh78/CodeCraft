
import { Outlet } from 'react-router-dom'

const CoursePlayerLayout = () => {
  return (
    <div>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default CoursePlayerLayout