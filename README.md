# LIU tentor package

`npm install liu-tentor-package`


# Functions

Get all packages

```ts
import { getCourses } from "liu-tentor-package";

const courses = await getCourses();
```


Get course statistic 

```ts
import { getCourseStatistic } from "liu-tentor-package";

const course = await getCourseStatistic("tata24");
```