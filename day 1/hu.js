class Calculation{
  constructor (a, b){
    this.a = a;
    this.b = b;
  }
  add() {
    return this.a + this.b;
  }
  sub() {
    return this.a - this.b;
  }
  mul(){
    return this.a * this.b;
  }
  div(){
    if(this.b != 0){
      return this.a / this.b;
    }else{
      return "this is divided by 0!!!!!!!";
    }
  }
}
module.exports = Calculation;