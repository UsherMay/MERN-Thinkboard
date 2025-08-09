import { Redis } from '@upstash/redis'
import {Ratelimit} from "@upstash/ratelimit";
import dotenv from "dotenv";

dotenv.config();
const tokenLimit = 100;
const windowLimit = "60 s";

// exemple 10 req per 20 sec
const rateLimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(tokenLimit,windowLimit)
});

export default rateLimit;