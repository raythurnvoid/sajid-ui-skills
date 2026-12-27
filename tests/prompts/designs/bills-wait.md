Build "Recurring", an app that shows people their monthly bills. Dark theme, near-black, one blue for the main action and purple as the second color. On a wide screen it has three columns: the side menu with pages and bank accounts, the list of bills, and the details of one bill.
Pages: Dashboard, Transactions, Accounts, Investments, Categories, Recurring (we are here). Accounts: Oak Checking $4,179, Roth IRA $13,566, Meme Stocks $69, Student Loan $27,450, Cash $288.
Bills in December: Dec 1 Rent Payment, Housing, $1,350.00, paid. Dec 3 Claude Pro, Software, $20.00, paid. Dec 5 Music Premium, Fun, $11.99, paid. Dec 9 Electricity Bill, Utilities, $67.00, paid. Dec 15 Cloud Free Tier, Software, $312.48. Dec 20 nextbigidea.dev Renewal, Software, $12.00. Dec 28 Films Standard, Fun, $17.99. So $342 is left to pay and $1,449 is paid.

Today the whole screen goes white with a spinner every time something loads. Please design the moments in which people wait. Use the address to open each one:
- index.html?state=start: the app opens and the bills are on their way. This often takes less than a second. We do not know yet how the list looks.
- index.html?state=sync: first use after people connected their banks. It takes up to a minute. We know that 2 of 5 accounts are done and that Meme Stocks is next.
- index.html?state=load: the bills are on their way, and we know how the list will look.
- index.html?state=refresh: the bills are on the screen, and the app gets the newest data.
- index.html without state: the normal page. A click on the mark of "Cloud Free Tier" says that it is paid. The server needs a second. In this version the server always fails, so people must understand what happened.

Ids: the whole middle column is #p1, the message when the server failed is #p2, and the row of Cloud Free Tier is #p3 with its button to mark it as paid.

Main size: 1512 x 850.
