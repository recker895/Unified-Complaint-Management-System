export default function OutputDisplay({ result }) {
    if (!result) return null;

    return (
        <div>
            <h3>AI Result</h3>
            <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
    );
}