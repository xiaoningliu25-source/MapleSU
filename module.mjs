import { appRoot } from '@prisma/composer';
import web from './dist/service.mjs';

export default appRoot('maplesu', ({ provision }) => {
  provision(web);
});
