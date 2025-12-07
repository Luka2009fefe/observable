export interface ToDoItem {
  id: number;
  name: string;
  pricePerNight: number;
  images: {
    id: number;
    source: string;
  }[];
}