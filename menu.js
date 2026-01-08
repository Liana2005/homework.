class Menu {
    #dishes = [];
 constructor(){
    this.dishes =
        [{name: "pizza", price : 3500},
            {name: "salad", price : 1900},
            {name : "breakfast", price: 4200}

         ];
    
    if(new.target === Menu){
        throw new Error("this is an abstract class");
        
    }


 }
   adddish(dish){
    this.#dishes.push(dish);

   }
   removedish(dishname){
    const index = this.#dishes.findIndex(d => d.name === dishname);
        if (index === -1) throw new DishNotFound("Dish not found");
        this.#dishes.splice(index, 1);
   }

   menuview(){
    return [ ... this.#dishes]
   }

  addDish(dish){
   throw new Error("this is an abstract method"); 

  }
     
 removeDish(dishName){
    throw new Error("this is an abstract method");
    
 }
 viewMenu(){
    throw new Error("this is an abstract method");
    
 }
increasePrice(dishName, percent){
    for(let i = 0; i< this.#dishes.length;i++)
  if(dishName === this.#dishes[i].name && price > 0){
    this.#dishes[i].price += this.#dishes[i].price * percent/100;
    return;
  }
  throw new Error("dishName is not found");
  

}
 decreasePrice(dishName, percent){
     for(let i = 0; i< this.#dishes.length;i++){
  if(dishName === this.#dishes[i].name && price > 0){
    this.#dishes[i].price -= this.#dishes[i].price * percent/100;
    return;
  }
}
  throw new Error("dishName is not found");
  

 }
 applyDemandPricing(popularDishNames){
    for(let i = 0; i< this.#dishes.length;i++){
     if(popularDishNames.includes(this.#dishes[i]) ){
        this.#dishes[i].price += this.#dishes[i].price * 15 / 100;
        return;
     }

    }

 }

}


class Customer{
    #orderHistory = []
  constructor(name,contactInfo){
    this.name = name;
    this.contactInfo = contactInfo;
   

  }

  placeOrder(order){
    if(typeof order !== "object"){
        throw new InvalidOrder("sorry: Invalid Order");
        
    }

    if(typeof order.item !== "string"){
        throw new InvalidOrder("sorry: Invalid Order");
    }

    if(typeof order.quantity !== "number" || order.quantity <= 0){
        throw new InvalidOrder("sorry: Invalid Order");
    }
     
    this.#orderHistory.push(
    {
        ...order,
       date: new Date() 
    })

  }

  viewOrderHistory(){
    return [...this.#orderHistory]

  }

}



class Order {
    #totalPrice = 0
constructor(customer){
    this.customer = customer;
    this.dishes = [];

}

 addDish(dishName, menus) {
   if (!dishName || menus <= 0) throw new InvalidOrder("Invalid dish or quantity");
        this.dishes.push({ dish, quantity });
        this.#totalPrice += dishName.price * menus;
 }
 getTotal() {
    return this.#totalPrice;
 }

 viewSummary(){

    const summary = {
        total : this.#totalPrice,
        item :  this.dishes.reduce((sum, d) => sum + d.quantity, 0)

    }
   

return summary;

}
}


class AppetizersMenu extends Menu{
    addDish(dish){
        if(!dish){
          throw new DishNotFound ("dish is not found")
        }

    }
    removeDish(dishName){
        
        this.removedish(dishName);

    }
    viewMenu(){
       this.menuview()

    }

}
class EntreesMenu extends Menu{
     addDish(dish){
        if(!dish){
          throw new DishNotFound ("dish is not found")
        }

    }
    
    removeDish(dishName){
        this.removedish(dishName);

    }
    viewMenu(){
       this.menuview()

    }


}
 class DessertsMenu extends Menu{
    addDish(dish){
        if(!dish){
          throw new DishNotFound ("dish is not found")
        }

    }
    removeDish(dishName){
        this.removedish(dishName);

    }
    viewMenu(){
       this.menuview()

    }


 }


class InvalidOrder extends Error{
    constructor(m){
        super(m)
        this.name = "Invalid Order";
    }
}
class DishNotFound extends Error {
    constructor(m){
        super(m)
        this.name = " Dish is not found";
    }
}