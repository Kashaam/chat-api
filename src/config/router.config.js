const router = require("express").Router();

router.get('/health', (req, res, next)=>{
    res.json({
        data: "",
        message: "Api is healthy and running well",
        status: "HEALTH_CHECK_SUCCESS",
        options: null
    })
})


module.exports= router;