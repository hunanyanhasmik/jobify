import { FaSuitcaseRolling, FaCalendarCheck } from "react-icons/fa";

import { useLoaderData } from "react-router-dom";
import Wrapper from "../assets/wrappers/StatsContainer";
import StatItem from "../components/StatItem";

const Admin = () => {
    const { users, jobs } = useLoaderData();
    console.log(users, jobs);
    return (
        <Wrapper>
            <StatItem
                title="current users"
                count={users}
                color="#e9b949"
                bcg="#fcefc7"
                icon={<FaSuitcaseRolling />}
            />
            <StatItem
                title="total jobs"
                count={jobs}
                color="#647acb"
                bcg="#e0e8f9"
                icon={<FaCalendarCheck />}
            />
        </Wrapper>
    );
};

export default Admin;
