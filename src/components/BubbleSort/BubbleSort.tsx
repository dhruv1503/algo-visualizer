import { useRef, useState } from "react";

export const BubbleSort = () => {
  const [arr, setArr] = useState<Array<number>>([]);
  const [sortedArr, setSortedArr] = useState<Array<number>>([]);
  const [snapShots, setSnapShots] = useState<Array<Array<number>>>([]);
  const inputRef = useRef(null);

  function bubbleSortAlgo(arr: Array<number>): Array<number> {
    if (!Array.isArray(arr)) return [];
    if (arr.length === 1) return arr;
    const result = [...arr];
    // run a loop over elements till last element
    for (let i = 0; i < result.length - 1; i++) {
      // run an inner loop to compare if next element is greater than current elment, run the loop till array length - 1 - iteration as last elment will be sorted
      for (let j = 0; j < result.length - i - 1; j++) {
        if (result[j] > result[j + 1]) {
          const swap = result[j + 1];
          result[j + 1] = result[j];
          result[j] = swap;
        }
      }
      const snapShotArr = [...result];
      setSnapShots((prevState) => [...prevState, snapShotArr]);
    }
    return result;
  }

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
          setSortedArr(bubbleSortAlgo(numsArr));
        }
      }
    } else {
      setArr([]);
    }
  };

  return (
    <>
      <h1>Bubble Sort</h1>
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
