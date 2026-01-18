import { LangString } from "../../modules/lang";
import React, {Component} from "react";
import "./style.less";
import components from "./assets/components.png"


export class FinishInitQuests extends Component<{}, {}> {
    constructor(props: any) {
        super(props);
    }

    render() {
        return <div className="chooseLocation">

            <div className="chooseLocation-content">

                <div>
                    {LangString("components.FinishInitQuests.FinishInitQuests.dc93d452f933a11dcae5c72e25d5e0f2")} <br/> {LangString("components.FinishInitQuests.FinishInitQuests.5a215f43dfb2ccbff36d6d0e55b2e475")}
                    <span>
                        {LangString("components.FinishInitQuests.FinishInitQuests.27d5b52d2f2f9cdff5f38cdf86c9a6a4")}
                    </span>
                </div>

                {/* <img src={components} className="chooseLocation-content__components" alt=""/> */}

            </div>

        </div>
    }
}