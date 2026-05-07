const {getUserService, getSearchService, getSearchIdService } = require('../services/userService')

async function getSearch(req, res){
    try{
        
        const result = await getSearchService()

        return res.json(result)

    } catch (err) {
        console.error(err)
        res.status(500).json({error: 'database error'})
    }
}

async function getSearchId(req, res) {
    try{
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id<1 || id > 2147483647){
           return res.status(400).json({error: 'invalid user id'})
        }

        const result = await getSearchIdService(id) 

        if (result.error){
            res.status(result.status).json({error: result.error})
        }

        return res.json(result)

    } catch (err) {
        console.error(err)
        res.status(500).json({error: 'database error'})
    }
}

async function getUsers(req, res) {
    try{
        const page = req.query.page? Number(req.query.page) : 1
        const limit = req.query.limit? Number(req.query.limit) :10
        
        if (
            !Number.isInteger(limit) || 
            limit < 1 || limit > 100 || 
            !Number.isInteger(page) || 
            page < 1
        ){
            return res.status(400).json({error: 'invalid limit or page' })
        }

        const result = await getUserService(page, limit)

        return res.json(result)

        
        } catch (err) {
            console.error(err)
            return res.status(500).json({error: "database error"})
        }
}

async function postRes(req, res) {
    console.log(req.body)
    res.json({ok: true})

}

async function getHealth(req, res) {
    res.send('ok').json({status: ok})
}

module.exports = {
    getUsers,
    getSearch,
    getSearchId,
    postRes,
    getHealth
}