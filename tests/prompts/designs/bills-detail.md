Build "Recurring", an app that shows people their monthly bills. Dark theme, near-black, one blue for the main action and purple as the second color. On a wide screen it has three columns: the side menu with pages and bank accounts, the list of bills, and the details of one bill.
Pages: Dashboard, Transactions, Accounts, Investments, Categories, Recurring (we are here). Accounts: Oak Checking $4,179, Roth IRA $13,566, Meme Stocks $69, Student Loan $27,450, Cash $288.
Bills in December: Dec 1 Rent Payment, Housing, $1,350.00, paid. Dec 3 Claude Pro, Software, $20.00, paid. Dec 5 Music Premium, Fun, $11.99, paid. Dec 9 Electricity Bill, Utilities, $67.00, paid. Dec 15 Cloud Free Tier, Software, $312.48. Dec 20 nextbigidea.dev Renewal, Software, $12.00. Dec 28 Films Standard, Fun, $17.99. So $342 is left to pay and $1,449 is paid.

A click on a bill opens it in the third column: name, category, next payment, the rules that find it (name, from $0 to $400, every month, on any day), a line chart of the price in the last 12 months, spent this year, average payment, and the account that paid last.

Real data is ugly. Show this as well:
- The chart comes from another server. For the bill "Cloud Free Tier" it could not be loaded.
- Dec 31, "Free Trial (ends today)", Software, monthly. We do not know the price yet.
- The bill of Dec 20 is really called "ifthisstartupworksimquittingmyjobandmovingtoaustin.dev Renewal". And there is Dec 29, "Streaming Premium Ultra 4K HDR Family Plan With Extra Screens", Fun, $24.89.
- Meme Stocks went up. The balance is now $1,302,447,016.
- The bill of Dec 20 was paid from "Oak Total Checking (Joint Account With Mom)", Checking account, $4,179.15.

Use the address to open a bill: index.html?bill=cloud opens Cloud Free Tier, index.html?bill=domain opens the bill of Dec 20. Ids: the third column is #p1, the chart part in it is #p2, the row of Dec 31 is #p3, the list of the month is #p4, the row of Meme Stocks in the side menu is #p5, the top of the third column with name and price is #p6, the part with the account that paid last is #p7.

Main size: 1512 x 850.
