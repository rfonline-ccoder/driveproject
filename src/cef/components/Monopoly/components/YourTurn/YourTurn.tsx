import { LangString } from "../../../../modules/lang";
import React, {useCallback, useEffect} from "react";
import "./style.less"
import {CustomEvent} from "../../../../modules/custom.event";
import {CEF} from "../../../../modules/CEF";

const YourTurn = (props: {hide: () => void, showSell: () => void, type: "buyFirm" | "payTax"}) => {
    const onLose = useCallback(() => {
        CustomEvent.triggerServer("monopoly:playerLeft")
        CEF.gui.setGui(null)
    }, [])

    const onSkip = useCallback(() => {
        CustomEvent.triggerServer("monopoly:buy:reject")
        props.hide()
    }, [])

    const onSell = useCallback(() => {
        if (props.type == "buyFirm")
            props.hide()
        props.showSell()
    }, [])

    useEffect(() =>  {
        const t = setTimeout(props.type == "buyFirm" ? onSkip : onLose, 30000)
        return () => clearTimeout(t)
    }, [])

    return <div className="monopoly-yourTurn">
        <div className="monopoly-yourTurn__title">{LangString("components.Monopoly.components.YourTurn.YourTurn.e988e37975f77634272dd89040afa4ed")}</div>
        {props.type == "buyFirm" &&
            <div className="monopoly-yourTurn__button monopoly-yourTurn__button-orange" onClick={onSkip}>{LangString("components.Monopoly.components.YourTurn.YourTurn.1ed720ea212feadc2422d36a81807b03")}</div>}
        {props.type == "payTax" &&
            <div className="monopoly-yourTurn__button monopoly-yourTurn__button-orange" onClick={onLose}>{LangString("components.Monopoly.components.YourTurn.YourTurn.2feac06894b156924a9f431ed8e04fb3")}</div>}
        <div className="monopoly-yourTurn__button" onClick={onSell}>{LangString("components.Monopoly.components.YourTurn.YourTurn.d69e0f469944132f7a92324d97fac859")}</div>
    </div>
}

export default YourTurn;