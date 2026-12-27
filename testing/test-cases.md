# Manual functional test cases

**Environment:** Local React frontend and Express backend, using the ten fictional providers in `backend/providers.json`.

Start both servers as described in the main README before running the tests. Clear search and reset category to All Categories between cases.

| ID | Scenario | Steps for reproducing | Expected result | Final result |
| --- | --- | --- | --- | --- |
| TC-01 | Initial loading | Open the frontend with the backend running. | Ten provider cards appear; count shows 10 of 10. | Pass |
| TC-02 | Search | Enter `quick` in the search field with All Categories selected. | Quick Fix appears; count shows 1 of 10. | Pass |
| TC-03 | Category filter | Clear search and select Cleaning. | Sparkle Home and Fresh Space appear; count shows 2 of 10. | Pass |
| TC-04 | Combined filtering | Select Plumbing and enter `quick`. | Only Quick Fix appears; count shows 1 of 10. | Pass |
| TC-05 | No results | Select All Categories and enter `zzzzz`. | No matching service providers found; count shows 0 of 10. | Pass |

Final manual testing completed and confirmed by the author. All five functional test scenarios passed.

## API evidence

- [Successful GET request](../screenshots/get-providers-200.png)
- [Invalid endpoint returning 404](../screenshots/invalid-endpoint-404.png)
- [SQL city aggregation](../screenshots/sql-city-count.png)
