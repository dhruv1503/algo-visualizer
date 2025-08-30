import { useRef, useState } from "react";

type Snapshot = {
  arr: Array<number>;
  mid: number;
};

export const BinarySearch = () => {
  const [arr, setArr] = useState<Array<number>>([]);
  const arrInputRef = useRef(null);
  const numberInputRef = useRef(null);
  const [numTofind, setNumToFind] = useState<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [snapshotArr, setSnapshotArr] = useState<Array<Snapshot>>([]);
  const binarySearchAlgo = (arr: Array<number>, num: number) => {
    if (!Array.isArray(arr)) {
      return -1;
    }
    if (arr.length === 1 && arr[0] === num) return 0;

    let firstIndex = 0;
    let lastIndex = arr.length - 1;
    let mid = Math.floor((firstIndex + lastIndex) / 2);
    let snapshots: Array<Snapshot> = [];
    let snapshot: Array<number> = [];
    while (firstIndex <= lastIndex) {
      if (arr[mid] === num) {
        snapshots.push({
          arr: [...arr].slice(firstIndex, lastIndex),
          mid: arr[mid],
        });
        setSnapshotArr(snapshots); // apply once before return
        return mid;
      }
      if (arr[mid] > num) {
        lastIndex = mid - 1;
        snapshot = [...arr.slice(0, mid)];
        snapshots.push({ arr: snapshot, mid: arr[mid] });
      }
      if (arr[mid] < num) {
        firstIndex = mid + 1;
        snapshot = [...arr.slice(mid + 1, arr.length)];
        snapshots.push({ arr: snapshot, mid: arr[mid] });
      }

      mid = Math.floor((firstIndex + lastIndex) / 2);
      //   const snapshotNum = arr[mid];
      //   console.log({ arr: snapshot, mid: snapshotNum });
      // ========================================
      //   setSnapshotArr((prevState) => [
      //     ...prevState,
      //     { arr: [...snapshot], mid: snapshotNum },
      //   ]);
      // Reactr batch update fails it
      // ==========================================
      //   snapshots.push({ arr: [...snapshot], mid: snapshotNum });
    }
    setSnapshotArr(snapshots);
    return -1;
  };

  const handleSubmitClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const { value: inputArr = "" } = arrInputRef?.current || {};
    const { value: numValue = "" } = numberInputRef?.current || {};

    if (numValue && inputArr) {
      const arr: Array<string> = inputArr.split(",");
      const numsArr: Array<number> = arr.map((item) => parseInt(item));
      const nanValueIndex = numsArr.findIndex((item) => isNaN(item));
      if (nanValueIndex === -1 && isNaN(parseInt(numValue))) {
        setArr([]);
        setNumToFind(null);
      } else {
        setArr(numsArr);
        setNumToFind(parseInt(numValue));
        const value: number = binarySearchAlgo(numsArr, parseInt(numValue));
        setIndex(value);
      }
    }
  };

  return (
    <>
      <h1>Binary Search</h1>
      <div>
        <label>Enter Array</label>
        <input placeholder="Enter comma seperated numbers" ref={arrInputRef} />
      </div>
      <div>
        <label>Enter Number to find</label>
        <input
          placeholder="Enter one number to search in array"
          ref={numberInputRef}
        />
      </div>
      <button onClick={handleSubmitClickHandler}>Sort</button>
      <div>
        <div>Input Array</div>
        <div>[ {arr.join(",")} ]</div>
      </div>
      <div>
        <div>Num to find</div>
        <div>{numTofind}</div>
      </div>
      <div>
        <div>Result Index</div>
        <div>{index}</div>
      </div>
      {snapshotArr && snapshotArr.length > 0 && (
        <div>
          Snapshots of Search
          <ul>
            {snapshotArr.map((item) => (
              <li key={crypto.randomUUID()}>
                <p>Arr: [ {item.arr.join(", ")} ]</p>
                <p>Mid Item: {item.mid}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
