export default async function userRegister(req, res, next){
    try{
        const { username } = req.body

        if(!username || username.length < 3){
            return res.status(400).json({ message: "Username is required and should be at least 3 characters long."})
        }

        next()
    } catch(error){
        return res.status(500).json({ message: "Server error" })
    }
}