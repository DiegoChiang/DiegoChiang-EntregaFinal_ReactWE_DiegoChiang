import { useEffect, useRef, useState } from "react";

enum Operator { //Agregar todas las operaciones
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "÷",
}

export default function useCalculator() {
  //10x20
  const [formula, setFormula] = useState<string>("0"); //10x20
  const [number, setNumber] = useState<string>("0"); //20
  const [prevNumber, setPrevNumber] = useState<string>("0"); //10

  const lastOperation = useRef<Operator>(null);

  const buildNumber = (numberString: string) => {
    console.log(numberString); //numberString = '1'

    //number: El numero que ya tengo. "0"
    //numberString: El número digitado. ""

    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString); //0.
      }
      if (numberString != "0" && !number.includes(".")) {
        return setNumber(numberString); //1 //si 0.000000001 //0
      }

      if (numberString == "0" && number == "0") {
        return; //0
      }
    }

    //number: 1 // numberString: 5 => 15
    setNumber(number + numberString);
  };

  useEffect(() => {
    setFormula(number);
  }, [number]);

  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = null;
  };

  const changeSign = () => {
    if (number.includes("-")) {
      setNumber(number.replace("-", ""));
    } else {
      setNumber("-" + number);
    }
  };

  const deleteLast = () => {
    if (number.length === 2 && number.includes("-")) {
      setNumber("0");
    } else {
      setNumber(number.slice(0, -1) || "0");
    }
  };

  const setLastNumber = () => {

    calculateResult();

    if (number.endsWith(".")) {
      //si es 552. => 522
      setPrevNumber(number.slice(0, -1));
    }

    setPrevNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.subtract;
  };

  useEffect(() => {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ").at(0) ?? "0";
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  const calculateSubResult = () => {
    const [firstValue, operator, secondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (isNaN(num2)) return num1;

    switch (operator) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        return 0;
    }
  };

  useEffect(() => {
    const subResult = calculateSubResult();
    setPrevNumber(String(subResult));
  }, [formula]);

  const calculateResult = () => {
    const result = calculateSubResult();
    setFormula(String(result));

    lastOperation.current = null;
    setPrevNumber("0");
  };

  return {
    formula,
    number,
    prevNumber,

    buildNumber,
    clean,
    changeSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    addOperation,
    subtractOperation,
    calculateResult,
  };
}
