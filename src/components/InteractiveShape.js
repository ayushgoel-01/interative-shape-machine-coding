import { useState, useEffect, useRef } from 'react';

function InteractiveShape({ size }){
    const [grid,setGrid] = useState(Array.from({length:size},() => new Array(size).fill(false)));
    const queue = useRef([]);
    const timerId = useRef([]);

    const handleClick = (rowIdx,colIdx,flag) => {
        if(timerId.current.length > 0 && flag) return;
        if(grid[rowIdx][colIdx] === true && flag === true) return;

        setGrid((prevGrid) => {
            const newGrid = prevGrid.map((row) => [...row]);
            newGrid[rowIdx][colIdx] = flag;
            if(flag){
                queue.current.push([rowIdx,colIdx]);
            }
            return newGrid;
        });
    };

    useEffect(() => {
        if(queue.current.length === size * size){
            queue.current.forEach(([rowIdx,colIdx], idx) => {
                timerId.current[idx] = setTimeout(() => {
                    handleClick(rowIdx, colIdx, false);
                    if(idx === timerId.current.length-1){
                        timerId.current = [];
                    }
                    }, 600 * (idx + 1));
            });
            queue.current = [];
        }
    },[grid]);

    useEffect(() => {
        return (() => {
            timerId.current.forEach((id) => clearTimeout(id));
        });
    },[]);

    return (
        <div className="container" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
            {grid.map((row,rowIdx) => {
                return <div key={rowIdx} className="row">
                        {row.map((cell,colIdx) => {
                            return (
                            <div key={`${rowIdx} - ${colIdx}`} 
                                onClick={() => handleClick(rowIdx,colIdx,true)}
                                className={`cell ${cell? 'active' : ''}`}> 
                            </div>)
                        })}
                    </div>
            })}
        </div>
    )
}

export default InteractiveShape;