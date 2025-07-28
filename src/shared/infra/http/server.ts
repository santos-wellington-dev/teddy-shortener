import { environment } from '../../container/providers/environment/env';

import { app } from './app';

const HOST = environment.SERVER_HOST ?? '';
const PORT = environment.SERVER_PORT ?? 5000;

app.listen(PORT, () => console.log(`🔥 Server Started! ${HOST}:${PORT}`));
