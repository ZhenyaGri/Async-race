import { uploadCars } from "../../../api";
import { Button } from "../../../components/button";
import { CarsContainer } from "./CarsContainer";
import { createCars } from "../../../components/generateCars";
import { CarFormSection } from "./сarFormSection";
import { countGenerateCars } from "../../../api/constants";

export class CarForm {
  private form: HTMLDivElement;
  public formCreate: CarFormSection;
  public formUpdate: CarFormSection;
  public carsContainer: CarsContainer;
  private buttonContainer: HTMLDivElement;
  private buttonRace: HTMLButtonElement;
  private buttonReset: HTMLButtonElement;
  private buttonGenerate: HTMLButtonElement;
  private parent: HTMLElement;
  public title: HTMLHeadingElement
  public pageNumber: HTMLParagraphElement;

  constructor(parent: HTMLElement, carsContainer: CarsContainer) {
    this.parent = parent;
    this.carsContainer = carsContainer;
    this.form = document.createElement("div");
    this.form.classList.add("car-form");
    this.formCreate = new CarFormSection("CREATE", carsContainer);
    this.formUpdate = new CarFormSection("UPDATE", carsContainer);
    this.buttonContainer = document.createElement("div");
    this.buttonContainer.classList.add("button-container");
    this.buttonRace = new Button("RACE").render();
    this.buttonReset = new Button("RESET").render();
    this.buttonGenerate = new Button("GENERATE CARS").render();

    this.title = document.createElement('h1');
    this.title.textContent = 'GARAGE (1)';
    this.pageNumber = document.createElement('p');
    this.pageNumber.textContent = 'Page #1';
    this.form.append(this.title, this.pageNumber);
  }

  render(): HTMLDivElement {
    this.buttonContainer.append(
      this.buttonRace,
      this.buttonReset,
      this.buttonGenerate
    );
    this.form.append(
      this.formCreate.render(),
      this.formUpdate.render(),
      this.buttonContainer
    );
    this.handleGenerateCars();

    return this.form;
  }

  public setCarCount(countCar: number) {
    CarsContainer.CarCount = countCar;
    console.log(countCar);
    this.title.textContent = `GARAGE (${CarsContainer.CarCount})`;
}

  handleGenerateCars() {
    this.buttonGenerate.addEventListener("click", async () => {
      const cars = createCars();
      if (this.carsContainer.carForm){
        this.carsContainer.carForm.setCarCount(CarsContainer.CarCount + countGenerateCars);
      }
      await uploadCars(cars, this.carsContainer);
    });
  }
}
