const{registerUserService, loginUserService, deleteUserService, getMeService} = require('../services/authService')



async function registerUser (req, res) {
    try{
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({error: 'missing fields'})
        }
        
        const result = await registerUserService(username, email, password)

        if (result.error){
            return res.status(result.status).json({error: result.error})
        }

        return res.json({
            message : result.message
        })

        } catch (err){
            console.error(err)
            return res.status(500).json({error: 'database error'})
    }
}

async function loginUser(req, res) {
    try{
        const {email, password} = req.body

        if (!email || !password){
            return res.status(400).json({error: 'missing fields'})
        }

        const result = await loginUserService(email, password)

        if(result.error){
            return res.status(result.status).json({error: result.error})
        }

        return res.json({
            message: 'login succesful',
            token: result.token
        })

    } catch (err) {
        console.error(err)
        return res.status(500).json({error: 'database error'})
    }
}

async function getMe(req, res) {
    try {
         
        const result = await getMeService(req.user.id)

        if(result.error){
            return res.status(result.status).json({error: result.error})
        }

        return res.json(result.user)
    
    } catch(err){
        console.error(err)
        return res.status(500).json({error: 'database error'})
    }
}

async function deleteUser(req, res) {
    try{
        const {email, password} = req.body

        if(!email || !password){
            return res.status(400).json({error: 'missing fields'})
        }

        const result = await deleteUserService(email, password) 

        if(result.error){
            return res.status(result.status).json({error: result.error})
        }

        return res.json({
            message: result.message
        })


    } catch(err){
        console.error(err)
        return res.status(500).json({error: 'database error'})
    }
}

module.exports = {
    registerUser,
    loginUser,
    getMe,
    deleteUser
}