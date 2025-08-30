import { useRef, useState } from "react";

export const InsertionSort = () => {
  const [arr, setArr] = useState<Array<number>>([]);
  const [sortedArr, setSortedArr] = useState<Array<number>>([]);
  const [snapShots, setSnapShots] = useState<Array<Array<number>>>([]);
  const inputRef = useRef(null);

  const insertionSortAlgo = (arr: Array<number>): Array<number> => {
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
    // 4. Run a loop through input array to compare
    for (let iterations = 1; iterations < result.length; iterations++) {
      // store value of current element
      const selectedEle = result[iterations];
      let j = iterations - 1;
      for (; j >= 0; j--) {
        if (result[j] > selectedEle) {
          result[j + 1] = result[j];
        } else {
          break;
        }
      }
      // insert element in j + 1 position
      result[j + 1] = selectedEle;

      // insert element when arr[iteration] <  selectedEle else, copy element to next value i.e. result[j + 1] = result[j];
      const currentSnapshot = [...result];
      setSnapShots((prevState) => [...prevState, currentSnapshot]);
    }
    console.log(result);
    return result;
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
          setSortedArr(insertionSortAlgo(numsArr));
        }
      }
    } else {
      setArr([]);
    }
  };

  return (
    <>
      <h1>Insertion Sort</h1>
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
