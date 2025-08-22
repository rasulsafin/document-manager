import React from 'react';
import {Box, Typography} from "@mui/material";
import {useNavigate} from "react-router";
import {Controls} from "../../components/controls/Controls";

const Index = () => {
    const navigate = useNavigate()
    return (
        <Box
            display="flex"
            justifyContent="center"
            flexDirection="column"
            alignItems="center"
            minHeight="100vh"
        >
            <Box
                display="flex"
                alignItems="center"
                flexDirection="column"
                borderRadius='20px'
                sx={{backgroundColor: "#fff",  boxShadow: 2}}
                p={4}
            >
                <Typography variant="h5">Для сброса пароля обратитесь в службу поддержки</Typography>
                <Typography component="a" href="mailto:info@bimscanner.com" variant="subtitle1">info@bimscanner.com</Typography>
                <Controls.Button type="button" onClick={() => navigate(-1)}>Назад</Controls.Button>
            </Box>

        </Box>
    );
};

export default Index;