Build "Recurring", an app that shows people their monthly bills. Dark theme, near-black, one blue for the main action and purple as the second color. On a wide screen it has three columns: the side menu with pages and bank accounts, the list of bills, and the details of one bill.
Pages: Dashboard, Transactions, Accounts, Investments, Categories, Recurring (we are here). Accounts: Oak Checking $4,179, Roth IRA $13,566, Meme Stocks $69, Student Loan $27,450, Cash $288.
Bills in December: Dec 1 Rent Payment, Housing, $1,350.00, paid. Dec 3 Claude Pro, Software, $20.00, paid. Dec 5 Music Premium, Fun, $11.99, paid. Dec 9 Electricity Bill, Utilities, $67.00, paid. Dec 15 Cloud Free Tier, Software, $312.48. Dec 20 nextbigidea.dev Renewal, Software, $12.00. Dec 28 Films Standard, Fun, $17.99. So $342 is left to pay and $1,449 is paid.

People can add a bill with the button "+". The form opens in the third column next to the list. It has: amount, name, date of the first payment, account, category, repeats (monthly), tags, a note, and a button to create it.
Problems of today: people click the button three times because nothing happens, and then they have three gym bills. When the server fails, everything they typed is gone. And they can create a bill of $0.

In this version the server needs two seconds. The first try always fails, the second one works.
Use index.html?form=1 to open the page with the form open and these values: Gym (starting January), $40, January 1, 2027, Oak Checking, Health, monthly, note "This year for real."

Ids: the third column with the form is #p1, the button that creates the bill is #p2, the error message of the server is #p3, the field for the amount with its message is #p4 (the input in it has the id amount).

Main size: 1512 x 850.
