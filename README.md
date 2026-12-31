# k6 Performance Testing Practice

I created this project during a QA automation seminar to practice performance testing with k6 and JavaScript.

I used the JSONPlaceholder API to test three different requests:

- Get all posts
- Get a random post
- Create a new post

The test runs for 40 seconds with up to 5 virtual users.

I also added some checks to verify the responses and set two thresholds for the response time and the HTTP error rate.

## How to run

Make sure you have k6 installed.

Run the following command from the project folder:

```bash
k6 run scripts/jsonplaceholder_load_test.js
```

To save the results in a JSON file:

```bash
k6 run --out json=results.json scripts/jsonplaceholder_load_test.js
```

The API I used is available at https://jsonplaceholder.typicode.com/
