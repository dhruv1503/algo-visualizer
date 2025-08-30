import { useRef, useState } from "react";

export const SelectionSort = () => {
  const [arr, setArr] = useState<Array<number>>([]);
  const [sortedArr, setSortedArr] = useState<Array<number>>([]);
  const [snapShots, setSnapShots] = useState<Array<Array<number>>>([]);
  const inputRef = useRef(null);

  const selectionSortAlgo = (arr: Array<number>): Array<number> => {
    // 1. check if input is an array;
    if (!Array.isArray(arr) || arr.length <= 0) {
      return [];
    }
    // 2. if array length is 1 return arr
    if (arr.length === 1) {
      return arr;
    }
    // 3. if array length is 2 compare arr1[0] and arr[1] and return re arranged array
    const result = [...arr];
    if (result.length === 2) {
      if (result[0] > result[1]) {
        return [arr[1], result[0]];
      } else {
        return result;
      }
    }
    // 4. Selection SORT
    // 4.0 declare a variable to track sorted array's length
    let largestVariable: number = Number.MIN_SAFE_INTEGER;
    let selectedIndex: number = -1;
    // 4.1 write a for loop and run it till the sorted array's length is param length - 1;
    for (let iterations = 0; iterations < result.length - 1; iterations++) {
      // 4.2 pick 1st element of array, store it and compare it with next elements in array,
      largestVariable = arr[0];
      selectedIndex = 0;

      for (let j = 1; j < result.length - iterations; j++) {
        // 4.3 if next elemnents are greater than selected elment, reassign the position and stored value
        if (result[j] > largestVariable) {
          largestVariable = result[j];
          selectedIndex = j;
        }
        // 4.4 when we react the end of array, swap positions of largest element and last element in the array;
        if (j === arr.length - iterations - 1) {
          const swap: number = result[selectedIndex];
          result[selectedIndex] = result[result.length - iterations - 1];
          result[result.length - iterations - 1] = swap;
        }
      }
      const snapshot = [...result];
      setSnapShots((prevState) => [...prevState, snapshot]);
    }
    // 4.5 return the sorted array
    return arr;
  };

  const handleSubmitClickHandler = (
    e: React.MouseEvent<HTMLButtonElement>
  ): void => {
    e.preventDefault();
    setSnapShots([]);
    if (inputRef && inputRef.current) {
      const { value = "" } = inputRef.current;
      if (!value) {
        setArr([]);
      } else {
        const arr: Array<string> = value.split(",");
        const numsArr: Array<number> = arr.map((item) => parseInt(item));
        const nanValueIndex = numsArr.findIndex((item) => isNaN(item));
        if (nanValueIndex !== -1) {
          setArr([]);
        } else;
        {
          setArr(numsArr);
          setSortedArr(selectionSortAlgo(numsArr));
        }
      }
    } else {
      setArr([]);
    }
  };

  return (
    <>
      <h1>Selection Sort</h1>
      <div>
        <label>Enter Array</label>
        <input placeholder="Enter comma seperated numbers" ref={inputRef} />
        <button onClick={handleSubmitClickHandler}>Sort</button>
        <div>
          <div>Input Array</div>
          <div>[ {arr.join(",")} ]</div>
        </div>
        <div>
          <div>Sorted Array</div>
          <div>[ {sortedArr.join(",")} ]</div>
        </div>
        {snapShots && snapShots.length > 0 && (
          <div>
            <div>Array Sorting Steps</div>
            <ul>
              {snapShots.map((item, index) => (
                <li key={`${item[item.length - 1]}-${index}`}>
                  [ {item.join(",")} ]
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};
