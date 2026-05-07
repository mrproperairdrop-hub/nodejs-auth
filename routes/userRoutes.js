const express = require('express')
const {getUsers, getSearch, getSearchId, postRes, getHealth} = require('../controllers/userController')


const router = express.Router()

router.get('/search', getSearch)
router.get('/search/:id', getSearchId)
router.get('/users', getUsers)
router.post('/res', postRes)
router.get('/health', getHealth)

module.exports = router