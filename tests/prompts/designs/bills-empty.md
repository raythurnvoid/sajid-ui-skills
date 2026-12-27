Build "Recurring", an app that shows people their monthly bills. Dark theme, near-black, one blue for the main action and purple as the second color. On a wide screen it has three columns: the side menu with pages and bank accounts, the list of bills, and the details of one bill.
Pages: Dashboard, Transactions, Accounts, Investments, Categories, Recurring (we are here). Accounts: Oak Checking $4,179, Roth IRA $13,566, Meme Stocks $69, Student Loan $27,450, Cash $288.
Bills in December: Dec 1 Rent Payment, Housing, $1,350.00, paid. Dec 3 Claude Pro, Software, $20.00, paid. Dec 5 Music Premium, Fun, $11.99, paid. Dec 9 Electricity Bill, Utilities, $67.00, paid. Dec 15 Cloud Free Tier, Software, $312.48. Dec 20 nextbigidea.dev Renewal, Software, $12.00. Dec 28 Films Standard, Fun, $17.99. So $342 is left to pay and $1,449 is paid.

Some moments have no bills to show or go wrong. Today the app says "No data" or "Error". Please design these moments. Use the address to open each one:
- index.html?state=new: a new user without any bill. The app finds bills in the transactions by itself, and people can add one.
- index.html?state=search: people searched for "gym", and there is no such bill.
- index.html?state=paid: people look only at the bills that are left to pay in December, but all are paid. The next one is Rent Payment on Jan 1.
- index.html?state=error: the bills could not be loaded, for the second time. Our server did not answer. The accounts of the user are fine. The help desk needs the code 7F3A-92C1.
- index.html?state=sync: four of five accounts are up to date. Oak Checking needs a new sign-in. People can close the message, but they must not forget it.
- index.html?state=one: people searched for "cloud", and there is one bill.

Ids: the middle column is #p1, the message of the sync state is #p2, the row of Oak Checking in the side menu is #p3, and the line that says how many bills were found is #p4.

Main size: 1512 x 850.
