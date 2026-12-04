'use client';
import useCounterStore from "@/shared/store/counter.store";


export default function AboutPage() {
    const { count, inc, dec } = useCounterStore();
    return (
        <div>
            <h1>About Page</h1>
            <div className="flex gap-2">
                <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => dec()}>Decrement</button>
                <span>{count}</span>
                <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => inc()}>Increment</button>
            </div>
        </div>
    );
}
