import { environment } from '../../container/providers/environment/env';
import { logger } from '../../container/providers/logger';
import { initializeAPM } from '../../container/providers/apm';

import { app } from './app';

const HOST = environment.SERVER_HOST ?? '';
const PORT = environment.PORT ?? 5000;

initializeAPM();

app.listen(PORT, () => logger.info(`🔥 Server Started! ${HOST}:${PORT}`));
