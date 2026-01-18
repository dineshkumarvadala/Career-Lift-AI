import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import RoadmapGenerator from '../components/common/RoadmapGenerator';

const RoadmapPage = () => {
    return (
        <PageWrapper title="Learning Roadmap">
            <RoadmapGenerator />
        </PageWrapper>
    );
};

export default RoadmapPage;
