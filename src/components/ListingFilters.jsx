
import { Search } from 'lucide-react';
import { memo, useState } from 'react';

import { Button, DateRangePicker,  Input, Stepper, } from '@/components/ui';  //(functions, components, variables, etc.)

const ListingFilters = ({ onChange }) => {
    const [Dates, setDates] = useState();
    const [Guest, setGuest] = useState(0);
    const [search, setSearch] = useState('');

    const handleSubmit = () => {
        onChange({ Dates, Guest, search });
    };

    return (
        <div  className='flex flex-row item-center justify-centre gap-2'>
            <Input
                className='w-[400px]'
                placeholder='Search destinations'
                value={search}
                onChange={(e) => { setSearch(e.target.value) }} />
            <DateRangePicker
                value={Dates}
                onChange={setDates}
                minDate={new Date()}
                placeholder='Add dates' />
            <Stepper label='Guest' onChange={setGuest} value={Guest} />
            <Button onClick={handleSubmit}>
                <Search className='h-4 w-4' />
            </Button>
        </div>
    );
};

export default memo(ListingFilters);
