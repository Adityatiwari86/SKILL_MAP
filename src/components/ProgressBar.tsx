import React from 'react';

interface ProgressBarProps {
    progress: number;
    color: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, color }) => {
    return (
        <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
                className={`${color} h-2.5 rounded-full`}
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar;
