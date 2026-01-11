import styled from "styled-components";

export const ItemContainer = styled.div`
    width: 80%;

    h3 {
        font-size: 32px;
        color: #FAFAFA;
    }

    p {
        font-size:16px;
        color: #FAFAFA60;
        margin-bottom:20px;
    }

    div{
        display: flex;
        gap: 20px;
    }
    a, button{
        padding: 8px 20px;
        margin-top:20px;

        border-radius: 5px;

        background-color: #efefefff;
        text-decoration: none;
    }

    button.remover {
        color: #FF0000;

    }

    hr {
        color: #FAFAFA60;
        margin: 20px 0;
    }
`