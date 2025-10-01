import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js"

@customElement("admin-actions")
export class AdminActions extends LitElement {
    @property() token?: string
    @state() agentList = []
    static styles = [
        css`
            :host {
                display: block;
            }
        `
    ];
async getAgents(){
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");
myHeaders.append("Authorization", `Bearer ${this.token}`);

const raw = JSON.stringify({
  "query": "query activeAgents($from:Long! $to:Long! $filter:AgentSessionFilters $extFilter:AgentSessionSpecificFilters $pagination:Pagination){agentSession(from:$from to:$to filter:$filter extFilter:$extFilter pagination:$pagination){agentSessions{isActive agentId agentName agentSessionId agentSignOutReason userLoginId endTime startTime state siteId siteName teamId teamName orgId orgName multiMediaProfileType skillsProfile agentSkills parentOrgId parentOrgName channelInfo{currentState lastActivityTime}}pageInfo{endCursor hasNextPage}intervalInfo{interval timezone}}}",
  "variables": {
    "from": "`${Date.now() - 86400000}`",
    "to": "17`${Date.now()}`",
    "filter": {
      "and": [
        {
          "isActive": {
            "equals": true
          }
        },
        {
          "channelInfo": {
            "channelType": {
              "equals": "telephony"
            }
          }
        }
      ]
    },
    "extFilter": {},
    "pagination": {}
  }
});

const requestOptions: object = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

try {
  const response = await fetch("https://api.wxcc-us1.cisco.com/search", requestOptions);
  const result = await response.json();
  console.log(result)
} catch (error) {
  console.error(error);
};
}
async logOutAgent(e: any){

}
    render() {
        return html``;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "admin-actions": AdminActions;
    }
}