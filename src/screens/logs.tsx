const assetPathPrefix = "/assets";
const imgRadar = `${assetPathPrefix}/0c78d.svg`;
const imgChevronDown = `${assetPathPrefix}/2a1ba.svg`;
const imgBell = `${assetPathPrefix}/a9bb2.svg`;
const imgNetwork = `${assetPathPrefix}/fd5fd.svg`;
const imgShieldCheck = `${assetPathPrefix}/9a06d.svg`;
const imgRouter = `${assetPathPrefix}/1f0f0.svg`;
const imgConnectionStatus = `${assetPathPrefix}/ccc99.svg`;
const imgNetwork1 = `${assetPathPrefix}/4a63a.svg`;
const imgMonitor = `${assetPathPrefix}/7848a.svg`;
const imgConnectionStatus1 = `${assetPathPrefix}/4d440.svg`;
const imgServer = `${assetPathPrefix}/aa082.svg`;
const imgConnectionStatus2 = `${assetPathPrefix}/aeaaa.svg`;
const imgFileText = `${assetPathPrefix}/a9aef.svg`;
const imgRefreshCw = `${assetPathPrefix}/b83dd.svg`;
const imgDownload = `${assetPathPrefix}/9c044.svg`;

export default function ZaznamyBezpecnostneUdalosti() {
  return (
    <div
      className="bg-[#f3f5f8] content-stretch flex flex-col items-start relative size-full"
      data-node-id="23:1117"
      data-name="Záznamy · Bezpečnostné udalosti"
    >
      <div
        className="bg-white border-[#dfe5ed] border-b border-solid content-stretch flex h-[64px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full"
        data-node-id="23:1118"
        data-name="Application header"
      >
        <div
          className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
          data-node-id="23:1119"
          data-name="Brand and workspace"
        >
          <div
            className="bg-[#285dd8] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[30px]"
            data-node-id="23:1120"
            data-name="Brand mark"
          >
            <div className="relative shrink-0 size-[21px]" data-node-id="23:1121" data-name="radar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadar} />
            </div>
          </div>
          <p
            className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#14243f] text-[17px] whitespace-nowrap"
            data-node-id="23:1123"
          >
            netwatch
          </p>
          <div
            className="bg-[#dfe5ed] h-[20px] relative shrink-0 w-px"
            data-node-id="23:1124"
            data-name="Divider"
          />
          <p
            className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] whitespace-nowrap"
            data-node-id="23:1125"
          >
            Sieťové centrum
          </p>
          <div
            className="relative shrink-0 size-[13px]"
            data-node-id="23:1126"
            data-name="chevron-down"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src={imgChevronDown}
            />
          </div>
        </div>
        <div
          className="content-stretch flex gap-[20px] items-center overflow-clip relative shrink-0"
          data-node-id="23:1128"
          data-name="Global controls"
        >
          <p
            className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
            data-node-id="23:1129"
          >
            LOKÁLNA SIEŤ / LAN-01
          </p>
          <div className="relative shrink-0 size-[18px]" data-node-id="23:1130" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </div>
          <div
            className="bg-[#dfe5ed] h-[24px] relative shrink-0 w-px"
            data-node-id="23:1132"
            data-name="Divider"
          />
          <div
            className="content-stretch flex gap-[9px] items-center overflow-clip relative shrink-0"
            data-node-id="23:1133"
            data-name="User"
          >
            <div
              className="bg-[#f3f5f8] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[30px]"
              data-node-id="23:1134"
              data-name="Avatar"
            >
              <p
                className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
                data-node-id="23:1135"
              >
                MK
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
              data-node-id="23:1136"
            >
              Bezpečnostný pracovník
            </p>
            <div
              className="relative shrink-0 size-[13px]"
              data-node-id="23:1137"
              data-name="chevron-down"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgChevronDown}
              />
            </div>
          </div>
          <a
            className="bg-white border border-[#dfe5ed] border-solid content-stretch cursor-pointer flex h-[36px] items-center overflow-clip px-[12px] relative rounded-[6px] shrink-0 w-[90px]"
            data-node-id="28:4695"
            data-name="Odhlásiť sa"
          >
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] text-left whitespace-nowrap"
              data-node-id="28:4696"
            >
              Odhlásiť sa
            </p>
          </a>
        </div>
      </div>
      <div
        className="content-stretch flex h-[936px] items-start overflow-clip relative shrink-0"
        data-node-id="23:1139"
        data-name="Dashboard"
      >
        <div
          className="bg-white border-[#dfe5ed] border-r border-solid content-stretch flex flex-col h-full items-start overflow-clip relative shrink-0 w-[212px]"
          data-node-id="23:1140"
          data-name="Sidebar"
        >
          <div
            className="content-stretch cursor-pointer flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative shrink-0 w-full"
            data-node-id="23:1141"
            data-name="Navigation"
          >
            <a
              className="content-stretch flex gap-[10px] h-[40px] items-center overflow-clip px-[12px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1142"
              data-name="Active navigation"
            >
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="23:1143"
                data-name="network"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgNetwork}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[13px] text-left whitespace-nowrap"
                data-node-id="23:1145"
              >
                Topológia siete
              </p>
            </a>
            <a
              className="content-stretch flex gap-[10px] h-[36px] items-center overflow-clip px-[12px] relative shrink-0 w-full"
              data-node-id="23:1146"
              data-name="Navigation item"
            >
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="23:1147"
                data-name="shield-check"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgShieldCheck}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[13px] text-left whitespace-nowrap"
                data-node-id="23:1149"
              >
                Bezpečnosť
              </p>
              <p
                className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#bb3f3b] text-[11px] text-left whitespace-nowrap"
                data-node-id="23:1150"
              >
                1
              </p>
            </a>
          </div>
          <div
            className="bg-[#dfe5ed] h-px relative shrink-0 w-full"
            data-node-id="23:1151"
            data-name="Divider"
          />
          <div
            className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] not-italic overflow-clip pb-[12px] pt-[22px] px-[20px] relative shrink-0 text-[#69768b] w-full whitespace-nowrap"
            data-node-id="23:1152"
            data-name="Device section heading"
          >
            <p
              className="font-['Inter:Bold'] font-bold relative shrink-0 text-[10px]"
              data-node-id="23:1153"
            >
              ZARIADENIA
            </p>
            <p
              className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[11px]"
              data-node-id="23:1154"
            >
              06
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[10px] relative shrink-0 w-full"
            data-node-id="23:1155"
            data-name="Device list"
          >
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1156"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1157"
                data-name="router"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgRouter}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap"
                data-node-id="23:1159"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1160"
                >
                  Router
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1161"
                >
                  192.168.1.1
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1162"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus}
                />
              </div>
            </div>
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1163"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1164"
                data-name="network"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgNetwork1}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap"
                data-node-id="23:1166"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1167"
                >
                  Switch 1
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1168"
                >
                  192.168.1.2
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1169"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus}
                />
              </div>
            </div>
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1170"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1171"
                data-name="network"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgNetwork1}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap"
                data-node-id="23:1173"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1174"
                >
                  Switch 2
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1175"
                >
                  192.168.1.3
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1176"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus}
                />
              </div>
            </div>
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1177"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1178"
                data-name="monitor"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgMonitor}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap"
                data-node-id="23:1180"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1181"
                >
                  PC-01
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1182"
                >
                  192.168.1.10
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1183"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus}
                />
              </div>
            </div>
            <a
              className="bg-white content-stretch cursor-pointer flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1184"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1185"
                data-name="monitor"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgMonitor}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative text-left whitespace-nowrap"
                data-node-id="23:1187"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1188"
                >
                  PC-02
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1189"
                >
                  192.168.1.11
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1190"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus1}
                />
              </div>
            </a>
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:1191"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:1192"
                data-name="server"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgServer}
                />
              </div>
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic overflow-clip relative whitespace-nowrap"
                data-node-id="23:1194"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:1195"
                >
                  Server
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:1196"
                >
                  192.168.1.20
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1197"
                data-name="Connection status"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus2}
                />
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip pt-[24px] px-[20px] relative shrink-0 w-full"
            data-node-id="23:1198"
            data-name="Log navigation"
          >
            <p
              className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
              data-node-id="23:1199"
            >
              ZÁZNAMY
            </p>
            <div
              className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
              data-node-id="23:1200"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:1201"
                data-name="file-text"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgFileText}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
                data-node-id="23:1203"
              >
                Log 1 · Sieťová prevádzka
              </p>
            </div>
            <div
              className="bg-[#edf3ff] content-stretch flex gap-[8px] items-center overflow-clip relative rounded-[6px] shrink-0"
              data-node-id="23:1204"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:1205"
                data-name="file-text"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgFileText}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#285dd8] text-[10px] whitespace-nowrap"
                data-node-id="23:1207"
              >
                Log 2 · Bezpečnostné udalosti
              </p>
            </div>
            <div
              className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
              data-node-id="23:1208"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:1209"
                data-name="file-text"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgFileText}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
                data-node-id="23:1211"
              >
                Log 3 · Systém
              </p>
            </div>
          </div>
          <div
            className="absolute bg-[#f8fafc] border border-[#dfe5ed] border-solid bottom-[18px] content-stretch flex flex-col gap-[7px] items-start left-[16px] overflow-clip p-[12px] rounded-[6px] w-[180px]"
            data-node-id="23:1212"
            data-name="Collector status"
          >
            <div
              className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0"
              data-node-id="23:1213"
              data-name="Status"
            >
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:1214"
                data-name="Indicator"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgConnectionStatus}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[11px] whitespace-nowrap"
                data-node-id="23:1215"
              >
                Monitorovanie aktívne
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[9px] whitespace-pre"
              data-node-id="23:1216"
            >{`SYNCHRONIZÁCIA  10:42:08`}</p>
          </div>
        </div>
        <div
          className="content-stretch flex flex-col gap-[20px] h-full items-start overflow-clip p-[24px] relative shrink-0 w-[1228px]"
          data-node-id="23:1217"
          data-name="Main workspace"
        >
          <div
            className="content-stretch flex h-[64px] items-center justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="23:1218"
            data-name="Page heading"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[7px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap"
              data-node-id="23:1219"
              data-name="Title group"
            >
              <div
                className="content-stretch flex gap-[7px] items-start overflow-clip relative shrink-0 text-[11px]"
                data-node-id="23:1220"
                data-name="Breadcrumb"
              >
                <p className="relative shrink-0 text-[#69768b]" data-node-id="23:1221">
                  Monitorovanie
                </p>
                <p className="relative shrink-0 text-[#94a0b1]" data-node-id="23:1222">
                  /
                </p>
                <p className="relative shrink-0 text-[#1d293d]" data-node-id="23:1223">
                  Záznamy
                </p>
              </div>
              <p className="relative shrink-0 text-[#1d293d] text-[26px]" data-node-id="23:1224">
                Bezpečnostné udalosti
              </p>
            </div>
            <div
              className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0"
              data-node-id="23:1225"
              data-name="Page actions"
            >
              <div
                className="bg-[#edf3ff] content-stretch flex gap-[6px] items-center overflow-clip px-[8px] py-[5px] relative rounded-[4px] shrink-0"
                data-node-id="23:1226"
                data-name="Status"
              >
                <div
                  className="relative shrink-0 size-[5px]"
                  data-node-id="23:1227"
                  data-name="Indicator"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgConnectionStatus}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#285dd8] text-[11px] whitespace-nowrap"
                  data-node-id="23:1228"
                >
                  Živé dáta
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex gap-[8px] h-[36px] items-center justify-center overflow-clip px-[12px] relative rounded-[6px] shrink-0"
                data-node-id="23:1229"
                data-name="Action"
              >
                <div
                  className="relative shrink-0 size-[15px]"
                  data-node-id="23:1230"
                  data-name="refresh-cw"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgRefreshCw}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:1232"
                >
                  Obnoviť
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex gap-[8px] h-[36px] items-center justify-center overflow-clip px-[12px] relative rounded-[6px] shrink-0"
                data-node-id="23:1233"
                data-name="Action"
              >
                <div
                  className="relative shrink-0 size-[15px]"
                  data-node-id="23:1234"
                  data-name="download"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgDownload}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:1236"
                >
                  Exportovať
                </p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[20px] h-[764px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="23:2231"
            data-name="Screen body"
          >
            <div
              className="content-stretch flex gap-[24px] h-[42px] items-center overflow-clip relative shrink-0 w-[1180px]"
              data-node-id="23:3507"
              data-name="Log categories"
            >
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3508"
                data-name="Sieťová prevádzka"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3509"
                >
                  Sieťová prevádzka
                </p>
              </div>
              <div
                className="bg-[#285dd8] content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3510"
                data-name="Bezpečnostné udalosti"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap"
                  data-node-id="23:3511"
                >
                  Bezpečnostné udalosti
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3512"
                data-name="Systém"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3513"
                >
                  Systém
                </p>
              </div>
            </div>
            <div
              className="bg-white border border-[#dfe5ed] border-solid content-stretch flex gap-[12px] h-[78px] items-center overflow-clip p-[20px] relative rounded-[8px] shrink-0 w-[1180px]"
              data-node-id="23:3514"
              data-name="Event filters"
            >
              <div
                className="bg-[#f8fafc] border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0 w-[376px]"
                data-node-id="23:3515"
                data-name="Search events"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] whitespace-nowrap"
                  data-node-id="23:3516"
                >
                  Hľadať zariadenie, IP adresu alebo udalosť…
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3517"
                data-name="Závažnosť: Všetky"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3518"
                >
                  Závažnosť: Všetky
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3519"
                data-name="Zariadenie: Všetky"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3520"
                >
                  Zariadenie: Všetky
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3521"
                data-name="Dnes · 23. 11. 2026"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3522"
                >
                  Dnes · 23. 11. 2026
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3523"
                data-name="Obnoviť filtre"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                  data-node-id="23:3524"
                >
                  Obnoviť filtre
                </p>
              </div>
            </div>
            <div
              className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col h-[604px] items-start overflow-clip relative rounded-[8px] shrink-0 w-[1180px]"
              data-node-id="23:3525"
              data-name="Security event table"
            >
              <div
                className="[word-break:break-word] content-stretch flex gap-[12px] h-[64px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px] whitespace-nowrap"
                data-node-id="23:3526"
                data-name="Event count"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[14px]"
                  data-node-id="23:3527"
                >
                  Denník udalostí
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:3528"
                >
                  8 záznamov
                </p>
              </div>
              <div
                className="[word-break:break-word] bg-[#f8fafc] content-stretch flex font-['Inter:Medium'] font-medium h-[40px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 text-[#69768b] text-[10px] w-[1180px]"
                data-node-id="23:3529"
                data-name="Column headers"
              >
                <p className="relative shrink-0 w-[112px]" data-node-id="23:3530">
                  ČAS
                </p>
                <p className="relative shrink-0 w-[150px]" data-node-id="23:3531">
                  ZÁVAŽNOSŤ
                </p>
                <p className="relative shrink-0 w-[160px]" data-node-id="23:3532">
                  ZARIADENIE
                </p>
                <p className="relative shrink-0 w-[440px]" data-node-id="23:3533">
                  UDALOSŤ
                </p>
                <p className="relative shrink-0 w-[180px]" data-node-id="23:3534">
                  STAV
                </p>
              </div>
              <a
                className="[word-break:break-word] bg-[#fff2f0] border-[#dfe5ed] border-solid border-t content-stretch cursor-pointer flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 text-left w-[1180px]"
                data-node-id="23:3535"
                data-name="Event 10:42:08"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3536"
                >
                  10:42:08
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#bb3f3b] text-[11px] w-[150px]"
                  data-node-id="23:3537"
                >
                  Vysoká
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3538"
                >
                  PC-02
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3539"
                >
                  Neobvyklá komunikácia v lokálnej sieti
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#bb3f3b] text-[11px] w-[180px]"
                  data-node-id="23:3540"
                >
                  Otvorené
                </p>
              </a>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3541"
                data-name="Event 10:41:52"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3542"
                >
                  10:41:52
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a36a13] text-[11px] w-[150px]"
                  data-node-id="23:3543"
                >
                  Upozornenie
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3544"
                >
                  Server
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3545"
                >
                  Spojenie so zariadením bolo prerušené
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3546"
                >
                  Evidované
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3547"
                data-name="Event 10:40:34"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3548"
                >
                  10:40:34
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3549"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3550"
                >
                  Router
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3551"
                >
                  Bezpečnostná kontrola bola dokončená
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3552"
                >
                  Dokončené
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3559"
                data-name="Event 10:40:15"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3560"
                >
                  10:40:15
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3561"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3562"
                >
                  PC-02
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3563"
                >
                  Nové zariadenie bolo pridané do monitorovania
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3564"
                >
                  Evidované
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3553"
                data-name="Event 10:40:02"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3554"
                >
                  10:40:02
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3555"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3556"
                >
                  Switch 2
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3557"
                >
                  Analýza sieťovej prevádzky bola dokončená
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3558"
                >
                  Dokončené
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3565"
                data-name="Event 10:35:12"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3566"
                >
                  10:35:12
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3567"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3568"
                >
                  PC-01
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3569"
                >
                  Bezpečnostná kontrola bez nálezu
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3570"
                >
                  Dokončené
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3571"
                data-name="Event 10:32:26"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3572"
                >
                  10:32:26
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3573"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3574"
                >
                  Switch 1
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3575"
                >
                  Bezpečnostná kontrola bez nálezu
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3576"
                >
                  Dokončené
                </p>
              </div>
              <div
                className="[word-break:break-word] border-[#dfe5ed] border-solid border-t content-stretch flex h-[54px] items-center leading-[normal] not-italic overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3577"
                data-name="Event 10:30:00"
              >
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[112px]"
                  data-node-id="23:3578"
                >
                  10:30:00
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[150px]"
                  data-node-id="23:3579"
                >
                  Informácia
                </p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[11px] w-[160px]"
                  data-node-id="23:3580"
                >
                  Router
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[12px] w-[440px]"
                  data-node-id="23:3581"
                >
                  Spustená pravidelná kontrola lokálnej siete
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[11px] w-[180px]"
                  data-node-id="23:3582"
                >
                  Dokončené
                </p>
              </div>
              <div
                className="content-stretch flex gap-[20px] h-[70px] items-center overflow-clip p-[20px] relative shrink-0 w-[1180px]"
                data-node-id="23:3583"
                data-name="Pagination"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[11px] w-[770px]"
                  data-node-id="23:3584"
                >
                  Zobrazených 1–8 z 8 udalostí
                </p>
                <div
                  className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                  data-node-id="23:3585"
                  data-name="Predchádzajúca"
                >
                  <p
                    className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                    data-node-id="23:3586"
                  >
                    Predchádzajúca
                  </p>
                </div>
                <div
                  className="bg-[#285dd8] content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                  data-node-id="23:3587"
                  data-name="1"
                >
                  <p
                    className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap"
                    data-node-id="23:3588"
                  >
                    1
                  </p>
                </div>
                <div
                  className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[36px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                  data-node-id="23:3589"
                  data-name="Ďalšia"
                >
                  <p
                    className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
                    data-node-id="23:3590"
                  >
                    Ďalšia
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="[word-break:break-word] content-stretch flex h-[20px] items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#69768b] w-full"
            data-node-id="23:2228"
            data-name="Workspace footer"
          >
            <p
              className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[9px] whitespace-pre"
              data-node-id="23:2229"
            >{`LAN-01  ·  192.168.1.0/24  ·  POSLEDNÁ AKTUALIZÁCIA 10:42:08`}</p>
            <p
              className="font-['Inter:Regular'] font-normal relative shrink-0 text-[10px] whitespace-nowrap"
              data-node-id="23:2230"
            >
              Obnovovanie každých 30 s
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
