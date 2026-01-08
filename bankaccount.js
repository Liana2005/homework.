class BankAccount {
    #balance = 0;
    #transactions = [];
    constructor(accountNumber,type){
        if(new.target == BankAccount){
            throw new Error("this is an abstract class");
        }
        this.accountNumber = accountNumber;
        this.type = type;
        if (typeof accountNumber !== "string"){
            throw new ValidationError("accountNumber must be string");

        }
        if(typeof type !== "string"){
            throw new ValidationError("type must be a string");
        }
        else if (type !== "joint" && type !== "individual"){
            throw new ValidationError("type isn't joint or individual");
            
        }
          
          }

          addTransaction(amount){
            this.#transactions.push({amount,
                timestampe : new Date()}
            )
          }

          increaseBalance(amount){
            this.#balance += amount;
          }

          decreaseBalance(amount){
          this.#balance -= amount;

          }
          
    deposit (amount){
        throw new Error ("this is an abstract method");
        
    }
    withdraw (amount){
        throw new Error("this is an abstarct method");
      
    }

   
    transferFunds(targetAccount,amount,actor){
        throw new Error("this is an abstrac method");
        
    }

    getBalance (){
        return this.#balance;
    }

    gettransactionsSummary (limit = 10){
        
    
    }
    getAlltransactions (){
     return this.#transactions;

    }

}

class Transactions {
 constructor({accountNumber,amount,accountType,timestamp}){
  if (amount <= 0){
    throw new InvalidTransactionError("amount can't be negative");  
  }
    this.accountNumber = accountNumber;
    this.amount = amount;
    this.accountType = accountType;
    this.timestamp = timestamp;

 }
}
 class Customer {
    #name 
    #contactinfo
 constructor(){
    this.accounts = [];

 }

 set name (value){
    if(value === "" || typeof value !== "string"){
        throw new ValidationError("name must be a string");
        
    }
    this.#name = value;

 }
 get name (){
    return this.#name;
 }

set contactinfo(value){
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phone = /^\+?\d{8,15}$/;
if(!email.test(value) &&  !phone.test(value)){
    throw new ValidationError("the contact info must be email or phone number");
}  
     this.#contactinfo = value;  
}

get contactinfo(){
    return this.#contactinfo;
}

 addAccount(account){
    this.accounts.push(account);

 }


 viewAccounts(){

    return this.accounts;
 }


viewTransactionHistory(accountNumber){
  const account = this.accounts.find(
    acc => acc.accountNumber === accountNumber
  );

  if(!account){
    throw new ValidationError("no such accountNumber exists");
  }

  return account.getAlltransactions();
}


}


 



class  IndividualAccount extends BankAccount{
  constructor(accountNumber,type){
    super(accountNumber,"individual")
  

  }

  deposit(amount){
    if(amount <= 0){ throw new InvalidTransactionError("amount can't be negative");
    }
    this.increaseBalance(amount)
     this.addTransaction(amount)

  }

  withdraw(amount){

    if(amount === 0 || typeof amount !== "number"){
        throw new InvalidTransactionError("Invalid value");
    }

    if(this.getBalance() < amount ){
        throw new InsufficientFunds("not enough money");
        
    }
    this.decreaseBalance(amount)
      this.addTransaction(-amount);
  }

  transferFunds(targetaccount,amount,actor){
     if (!(targetaccount instanceof BankAccount)) {
            throw new ValidationError("Target must be a BankAccount");
        }
        if (actor !== this) {
            throw new AuthorizationError("Not authorized");
        }
        if(this.getBalance() < amount){
            throw new InsufficientFunds("not enough money");
            
        }

    }

  
 gettransactionsSummary(limit = 10){
    var sum = 0;
    for(let i =0 ; i< limit; i++){
       sum += this.getAlltransactions()[i].amount;

    }
    return sum;
 }

 }





class JointAccount extends BankAccount{
  constructor(accountNumber,type){
    super(accountNumber,"joint")
    

  }

  deposit(amount){
    if(amount <= 0){ throw new InvalidTransactionError("amount can't be negative");
    }
     this.increaseBalance(amount)
     this.addTransaction(amount)

  }

  withdraw(amount){
   if(amount === 0 || typeof amount !== "number"){
        throw new InvalidTransactionError("Invalid value");
    }
if(this.getBalance() < amount){
    throw new InsufficientFunds("not enough money");
    
}

    this.decreaseBalance(amount);
      this.addTransaction(-amount);

  }

  transferFunds(targetaccount,amount,actor){
     if (!(targetaccount instanceof BankAccount)) {
            throw new ValidationError("Target must be a BankAccount");
        }
        if (actor !== this) {
            throw new AuthorizationError("Not authorized");
        }
        

 }
 gettransactionsSummary(limit){
       var sum = 0;
    for(let i =0 ; i< limit; i++){
       sum += this.getAlltransactions()[i].amount;

    }
    return sum;
 }

 }



class InsufficientFunds extends Error{
    constructor(n){
        super(n)
        this.name = "InsufficientFunds";
    }
}
class InvalidTransactionError extends Error{
    constructor(n){
        super(n)
        this.name = "InvalidTransactionError";
    }
}

class AuthorizationError extends Error{
    constructor(n){
        super(n)
        this.name = "AuthorizationError";
    }
}

class ValidationError extends Error{
    constructor(n){
        super(n)
        this.name = "ValidationError";
    }
}


const individualAccount = new IndividualAccount("12345678");
const jointAccount = new JointAccount("12345678");

individualAccount.deposit(1000);
individualAccount.transferFunds(jointAccount,300,individualAccount);

console.log(individualAccount.getBalance());
console.log(jointAccount.getBalance());