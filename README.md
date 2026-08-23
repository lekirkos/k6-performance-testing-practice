\# k6 Performance Testing Practice



This repository contains k6 performance testing practice using JavaScript and the JSONPlaceholder public API.



The project was created while learning modern performance testing, load testing with JavaScript, virtual users, stages, checks, thresholds, groups, think time, and command-line execution with k6.



\## Technologies Used



\- k6

\- JavaScript

\- JSONPlaceholder API

\- Command Line

\- Performance thresholds

\- JSON results export



\## Project Structure



```text

k6-performance-testing-practice/

├── scripts/

│   └── jsonplaceholder\_load\_test.js

├── results/

├── .gitignore

└── README.md

```



\## API Used



This project uses the public JSONPlaceholder API:



```text

https://jsonplaceholder.typicode.com

```



\## Test Scenario



The k6 script executes a small load test with the following API actions:



```text

GET  /posts

GET  /posts/{random\_id}

POST /posts

```



The test uses groups to organize the workflow:



```text

Get posts list

Get single post

Create post

```



\## Load Profile



The test uses stages:



```text

Ramp up to 5 virtual users over 10 seconds

Hold 5 virtual users for 20 seconds

Ramp down to 0 users over 10 seconds

```



\## k6 Concepts Practiced



This project demonstrates:



\- JavaScript-based load testing

\- Virtual users

\- Stages

\- Ramp-up

\- Ramp-down

\- HTTP GET requests

\- HTTP POST requests

\- Checks

\- Thresholds

\- Groups

\- Think time with sleep

\- Dynamic random post IDs

\- Use of `\_\_VU`

\- JSON result export



\## Thresholds



The test includes performance pass/fail criteria:



```javascript

thresholds: {

&#x20; http\_req\_duration: \['p(95)<1000'],

&#x20; http\_req\_failed: \['rate<0.01'],

}

```



This means:



```text

95% of requests should complete under 1000ms

HTTP error rate should stay below 1%

```



\## How to Run the Test



Run the test:



```cmd

k6 run scripts\\jsonplaceholder\_load\_test.js

```



Run the test and export raw JSON results:



```cmd

k6 run --out json=results\\results.json scripts\\jsonplaceholder\_load\_test.js

```



\## Example Successful Run



```text

http\_req\_duration

✓ 'p(95)<1000' p(95)=461.17ms



http\_req\_failed

✓ 'rate<0.01' rate=0.00%



checks\_succeeded: 100.00%

checks\_failed: 0.00%



http\_reqs: 105

http\_req\_failed: 0.00%

```



\## Notes



This is a learning/practice project, not a production-scale performance test.



The JSONPlaceholder API is a fake public API for testing and prototyping. POST requests return successful responses, but the data is not permanently saved on the server.



The `results/` folder contains generated local output and is ignored by Git.


## Optional HTML Report

k6 can generate a local HTML report using the web dashboard export:

```cmd
set K6_WEB_DASHBOARD=true
set K6_WEB_DASHBOARD_EXPORT=results\k6-report.html
k6 run scripts\jsonplaceholder_load_test.js
```

Open the generated report:

```cmd
start results\k6-report.html
```

The `results/` folder is ignored by Git because it contains generated local output.
