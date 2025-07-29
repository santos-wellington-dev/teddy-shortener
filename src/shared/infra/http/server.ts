import { environment } from '../../container/providers/environment/env';
import { logger } from '../../container/providers/logger';

import { app } from './app';

const HOST = environment.SERVER_HOST ?? '';
const PORT = environment.PORT ?? 5000;

app.listen(PORT, () => logger.info(`🔥 Server Started! ${HOST}:${PORT}`));
