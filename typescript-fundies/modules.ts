import { Person, hireDeveloper } from './person';
let human: Person;

import Worker from './person';
let engineer: Worker = new Worker();

import { StaffMember as CoWorker } from './person';
let emp: CoWorker = new CoWorker();

// Importing ALL elements
import * as HR from './person';
HR.hireDeveloper();