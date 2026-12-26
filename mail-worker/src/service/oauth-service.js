import orm from '../entity/orm';
import { oauth } from '../entity/oauth';
import { inArray } from 'drizzle-orm';

export default {
    async deleteByUserIds(c, userIds) {
        await orm(c).delete(oauth).where(inArray(oauth.userId, userIds)).run();
    },
};
