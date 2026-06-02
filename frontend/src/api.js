import axios from 'axios'

const axiosapi= axios.create({
    baseURL:"http://localhost:4000"
})

axiosapi.defaults.withCredentials = true

export default axiosapi



