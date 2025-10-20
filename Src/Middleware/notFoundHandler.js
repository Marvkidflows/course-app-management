

const notFoundHandler = (req,res,Next) =>{
return res.status(404).json({
    messsage:"Route not found"
})
}
module.exports = notFoundHandler