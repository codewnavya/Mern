import { ratelimit } from "@upstash/ratelimit";

const rateLimiter = async (req, res, next) => {

    try {
        const { success } = await ratelimit.limit("my-limit-key");
        if (!success) {
            return res.status(429).json({ message: "Too many requests" });
        }
        next();
    }
    catch (error) {
        console.log("rate limiter is", error)
        next(error);
    }
}

export default rateLimiter;