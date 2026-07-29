const API_BASE_URL = 'http://localhost:8080/api/v1'

export const registerService = {
    //Register new User
    register: async (userData) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`,{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(userData)
        })
        return await response.json()
    },

    //Check if phone is registered
    checkPhone: async (phoneNo) => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login?phoneNo=${phoneNo}`,{
                method: 'POST'
            })
            return await response.json()
        }catch (e){
            return {success: false, message: 'Network error'}
        }
    }

}

export default registerService