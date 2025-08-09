import rateLimit from "../config/upstash.js";

const rateLimiter = async (req, res, next)=> {
    try{
        const { success } = await rateLimit.limit("my-limit-key");//"my-limit-key"should be replace by userId if there is a authentification system
        if(!success){
            return res.status(429).send({message:"to Many requests, please try again later"});
        }

        next()
    }
    catch(err){
        console.error("Rate Limite error: ",err);
        next(err);

    }
}

export default rateLimiter;