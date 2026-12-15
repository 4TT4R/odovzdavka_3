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

export default function BezpecnostPrehlad() {
  return (
    <div
      className="bg-[#f3f5f8] content-stretch flex flex-col items-start relative size-full"
      data-node-id="23:2"
      data-name="Bezpečnosť · Prehľad"
    >
      <div
        className="bg-white border-[#dfe5ed] border-b border-solid content-stretch flex h-[64px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full"
        data-node-id="23:3"
        data-name="Application header"
      >
        <div
          className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
          data-node-id="23:4"
          data-name="Brand and workspace"
        >
          <div
            className="bg-[#285dd8] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[30px]"
            data-node-id="23:5"
            data-name="Brand mark"
          >
            <div className="relative shrink-0 size-[21px]" data-node-id="23:6" data-name="radar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadar} />
            </div>
          </div>
          <p
            className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#14243f] text-[17px] whitespace-nowrap"
            data-node-id="23:8"
          >
            netwatch
          </p>
          <div
            className="bg-[#dfe5ed] h-[20px] relative shrink-0 w-px"
            data-node-id="23:9"
            data-name="Divider"
          />
          <p
            className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] whitespace-nowrap"
            data-node-id="23:10"
          >
            Sieťové centrum
          </p>
          <div
            className="relative shrink-0 size-[13px]"
            data-node-id="23:11"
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
          data-node-id="23:13"
          data-name="Global controls"
        >
          <p
            className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
            data-node-id="23:14"
          >
            LOKÁLNA SIEŤ / LAN-01
          </p>
          <div className="relative shrink-0 size-[18px]" data-node-id="23:15" data-name="bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBell} />
          </div>
          <div
            className="bg-[#dfe5ed] h-[24px] relative shrink-0 w-px"
            data-node-id="23:17"
            data-name="Divider"
          />
          <div
            className="content-stretch flex gap-[9px] items-center overflow-clip relative shrink-0"
            data-node-id="23:18"
            data-name="User"
          >
            <div
              className="bg-[#f3f5f8] content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[30px]"
              data-node-id="23:19"
              data-name="Avatar"
            >
              <p
                className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
                data-node-id="23:20"
              >
                MK
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[12px] whitespace-nowrap"
              data-node-id="23:21"
            >
              Bezpečnostný pracovník
            </p>
            <div
              className="relative shrink-0 size-[13px]"
              data-node-id="23:22"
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
            data-node-id="28:4692"
            data-name="Odhlásiť sa"
          >
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] text-left whitespace-nowrap"
              data-node-id="28:4693"
            >
              Odhlásiť sa
            </p>
          </a>
        </div>
      </div>
      <div
        className="content-stretch flex h-[936px] items-start overflow-clip relative shrink-0"
        data-node-id="23:24"
        data-name="Dashboard"
      >
        <div
          className="bg-white border-[#dfe5ed] border-r border-solid content-stretch flex flex-col h-full items-start overflow-clip relative shrink-0 w-[212px]"
          data-node-id="23:25"
          data-name="Sidebar"
        >
          <div
            className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[16px] relative shrink-0 w-full"
            data-node-id="23:26"
            data-name="Navigation"
          >
            <a
              className="content-stretch cursor-pointer flex gap-[10px] h-[40px] items-center overflow-clip px-[12px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:27"
              data-name="Active navigation"
            >
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="23:28"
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
                data-node-id="23:30"
              >
                Topológia siete
              </p>
            </a>
            <div
              className="bg-[#edf3ff] content-stretch flex gap-[10px] h-[36px] items-center overflow-clip px-[12px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:31"
              data-name="Navigation item"
            >
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="23:32"
                data-name="shield-check"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgShieldCheck}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#285dd8] text-[13px] whitespace-nowrap"
                data-node-id="23:34"
              >
                Bezpečnosť
              </p>
              <p
                className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#bb3f3b] text-[11px] whitespace-nowrap"
                data-node-id="23:35"
              >
                1
              </p>
            </div>
          </div>
          <div
            className="bg-[#dfe5ed] h-px relative shrink-0 w-full"
            data-node-id="23:36"
            data-name="Divider"
          />
          <div
            className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] not-italic overflow-clip pb-[12px] pt-[22px] px-[20px] relative shrink-0 text-[#69768b] w-full whitespace-nowrap"
            data-node-id="23:37"
            data-name="Device section heading"
          >
            <p
              className="font-['Inter:Bold'] font-bold relative shrink-0 text-[10px]"
              data-node-id="23:38"
            >
              ZARIADENIA
            </p>
            <p
              className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[11px]"
              data-node-id="23:39"
            >
              06
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[4px] items-start overflow-clip px-[10px] relative shrink-0 w-full"
            data-node-id="23:40"
            data-name="Device list"
          >
            <div
              className="bg-white content-stretch flex gap-[10px] h-[59px] items-center overflow-clip px-[10px] relative rounded-[6px] shrink-0 w-full"
              data-node-id="23:41"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:42"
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
                data-node-id="23:44"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:45"
                >
                  Router
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:46"
                >
                  192.168.1.1
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:47"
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
              data-node-id="23:48"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:49"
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
                data-node-id="23:51"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:52"
                >
                  Switch 1
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:53"
                >
                  192.168.1.2
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:54"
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
              data-node-id="23:55"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:56"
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
                data-node-id="23:58"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:59"
                >
                  Switch 2
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:60"
                >
                  192.168.1.3
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:61"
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
              data-node-id="23:62"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:63"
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
                data-node-id="23:65"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:66"
                >
                  PC-01
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:67"
                >
                  192.168.1.10
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:68"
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
              data-node-id="23:69"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:70"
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
                data-node-id="23:72"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:73"
                >
                  PC-02
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:74"
                >
                  192.168.1.11
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:75"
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
              data-node-id="23:76"
              data-name="Device"
            >
              <div
                className="relative shrink-0 size-[17px]"
                data-node-id="23:77"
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
                data-node-id="23:79"
                data-name="Identity"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[12px]"
                  data-node-id="23:80"
                >
                  Server
                </p>
                <p
                  className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[#69768b] text-[11px]"
                  data-node-id="23:81"
                >
                  192.168.1.20
                </p>
              </div>
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:82"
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
            data-node-id="23:83"
            data-name="Log navigation"
          >
            <p
              className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
              data-node-id="23:84"
            >
              ZÁZNAMY
            </p>
            <div
              className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
              data-node-id="23:85"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:86"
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
                data-node-id="23:88"
              >
                Log 1 · Sieťová prevádzka
              </p>
            </div>
            <a
              className="content-stretch cursor-pointer flex gap-[8px] items-center overflow-clip relative shrink-0"
              data-node-id="23:89"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:90"
                data-name="file-text"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgFileText}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] text-left whitespace-nowrap"
                data-node-id="23:92"
              >
                Log 2 · Bezpečnostné udalosti
              </p>
            </a>
            <div
              className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
              data-node-id="23:93"
              data-name="Log"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="23:94"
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
                data-node-id="23:96"
              >
                Log 3 · Systém
              </p>
            </div>
          </div>
          <div
            className="absolute bg-[#f8fafc] border border-[#dfe5ed] border-solid bottom-[18px] content-stretch flex flex-col gap-[7px] items-start left-[16px] overflow-clip p-[12px] rounded-[6px] w-[180px]"
            data-node-id="23:97"
            data-name="Collector status"
          >
            <div
              className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0"
              data-node-id="23:98"
              data-name="Status"
            >
              <div
                className="relative shrink-0 size-[5px]"
                data-node-id="23:99"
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
                data-node-id="23:100"
              >
                Monitorovanie aktívne
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['IBM_Plex_Mono:Regular'] leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[9px] whitespace-pre"
              data-node-id="23:101"
            >{`SYNCHRONIZÁCIA  10:42:08`}</p>
          </div>
        </div>
        <div
          className="content-stretch flex flex-col gap-[20px] h-full items-start overflow-clip p-[24px] relative shrink-0 w-[1228px]"
          data-node-id="23:102"
          data-name="Main workspace"
        >
          <div
            className="content-stretch flex h-[64px] items-center justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="23:103"
            data-name="Page heading"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[7px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap"
              data-node-id="23:104"
              data-name="Title group"
            >
              <div
                className="content-stretch flex gap-[7px] items-start overflow-clip relative shrink-0 text-[11px]"
                data-node-id="23:105"
                data-name="Breadcrumb"
              >
                <p className="relative shrink-0 text-[#69768b]" data-node-id="23:106">
                  Monitorovanie
                </p>
                <p className="relative shrink-0 text-[#94a0b1]" data-node-id="23:107">
                  /
                </p>
                <p className="relative shrink-0 text-[#1d293d]" data-node-id="23:108">
                  Bezpečnosť
                </p>
              </div>
              <p className="relative shrink-0 text-[#1d293d] text-[26px]" data-node-id="23:109">
                Bezpečnosť siete
              </p>
            </div>
            <div
              className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0"
              data-node-id="23:110"
              data-name="Page actions"
            >
              <div
                className="bg-[#edf3ff] content-stretch flex gap-[6px] items-center overflow-clip px-[8px] py-[5px] relative rounded-[4px] shrink-0"
                data-node-id="23:111"
                data-name="Status"
              >
                <div
                  className="relative shrink-0 size-[5px]"
                  data-node-id="23:112"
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
                  data-node-id="23:113"
                >
                  Živé dáta
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex gap-[8px] h-[36px] items-center justify-center overflow-clip px-[12px] relative rounded-[6px] shrink-0"
                data-node-id="23:114"
                data-name="Action"
              >
                <div
                  className="relative shrink-0 size-[15px]"
                  data-node-id="23:115"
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
                  data-node-id="23:117"
                >
                  Obnoviť
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex gap-[8px] h-[36px] items-center justify-center overflow-clip px-[12px] relative rounded-[6px] shrink-0"
                data-node-id="23:118"
                data-name="Action"
              >
                <div
                  className="relative shrink-0 size-[15px]"
                  data-node-id="23:119"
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
                  data-node-id="23:121"
                >
                  Exportovať
                </p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[20px] h-[764px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="23:1116"
            data-name="Screen body"
          >
            <div
              className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal gap-[20px] h-[112px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 w-[1180px] whitespace-nowrap"
              data-node-id="23:3347"
              data-name="Security metrics"
            >
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[8px] h-[112px] items-start overflow-clip p-[18px] relative rounded-[8px] shrink-0 w-[280px]"
                data-node-id="23:3348"
                data-name="Otvorené incidenty"
              >
                <p className="relative shrink-0 text-[#69768b] text-[12px]" data-node-id="23:3349">
                  Otvorené incidenty
                </p>
                <p className="relative shrink-0 text-[#bb3f3b] text-[28px]" data-node-id="23:3350">
                  1
                </p>
                <p className="relative shrink-0 text-[#69768b] text-[11px]" data-node-id="23:3351">
                  Vyžaduje vašu pozornosť
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[8px] h-[112px] items-start overflow-clip p-[18px] relative rounded-[8px] shrink-0 w-[280px]"
                data-node-id="23:3352"
                data-name="Rizikové zariadenia"
              >
                <p className="relative shrink-0 text-[#69768b] text-[12px]" data-node-id="23:3353">
                  Rizikové zariadenia
                </p>
                <p className="relative shrink-0 text-[#1d293d] text-[28px]" data-node-id="23:3354">
                  1 / 6
                </p>
                <p className="relative shrink-0 text-[#69768b] text-[11px]" data-node-id="23:3355">
                  PC-02 · vysoké riziko
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[8px] h-[112px] items-start overflow-clip p-[18px] relative rounded-[8px] shrink-0 w-[280px]"
                data-node-id="23:3356"
                data-name="Monitorované zariadenia"
              >
                <p className="relative shrink-0 text-[#69768b] text-[12px]" data-node-id="23:3357">
                  Monitorované zariadenia
                </p>
                <p className="relative shrink-0 text-[#1d293d] text-[28px]" data-node-id="23:3358">
                  5 / 6
                </p>
                <p className="relative shrink-0 text-[#69768b] text-[11px]" data-node-id="23:3359">
                  Server je momentálne neaktívny
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[8px] h-[112px] items-start overflow-clip p-[18px] relative rounded-[8px] shrink-0 w-[280px]"
                data-node-id="23:3360"
                data-name="Posledná analýza"
              >
                <p className="relative shrink-0 text-[#69768b] text-[12px]" data-node-id="23:3361">
                  Posledná analýza
                </p>
                <p className="relative shrink-0 text-[#1d293d] text-[28px]" data-node-id="23:3362">
                  10:42
                </p>
                <p className="relative shrink-0 text-[#69768b] text-[11px]" data-node-id="23:3363">
                  Dnes · automatická kontrola
                </p>
              </div>
            </div>
            <div
              className="bg-[#fff2f0] border border-[#f2d2ce] border-solid content-stretch flex gap-[24px] h-[132px] items-center overflow-clip p-[24px] relative rounded-[8px] shrink-0 w-[1180px]"
              data-node-id="23:3364"
              data-name="Active incident"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[9px] h-[84px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-[850px]"
                data-node-id="23:3365"
                data-name="Incident summary"
              >
                <p
                  className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#bb3f3b] text-[10px] whitespace-pre"
                  data-node-id="23:3366"
                >{`AKTÍVNY INCIDENT  ·  PC-02`}</p>
                <p
                  className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[19px] whitespace-nowrap"
                  data-node-id="23:3367"
                >
                  Neobvyklá komunikácia v lokálnej sieti
                </p>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[12px] whitespace-nowrap"
                  data-node-id="23:3368"
                >
                  Zariadenie 192.168.1.11 dosiahlo rizikové skóre 87/100. Skontrolujte analýzu a
                  odporúčané opatrenia.
                </p>
              </div>
              <a
                className="bg-[#285dd8] content-stretch cursor-pointer flex h-[34px] items-center overflow-clip p-[12px] relative rounded-[5px] shrink-0"
                data-node-id="23:3369"
                data-name="Zobraziť detail incidentu"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-left text-white whitespace-nowrap"
                  data-node-id="23:3370"
                >
                  Zobraziť detail incidentu
                </p>
              </a>
            </div>
            <div
              className="content-stretch flex gap-[20px] h-[480px] items-start overflow-clip relative shrink-0 w-[1180px]"
              data-node-id="23:3371"
              data-name="Security workspace"
            >
              <div
                className="[word-break:break-word] bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[16px] h-[480px] items-start leading-[normal] not-italic overflow-clip p-[20px] relative rounded-[8px] shrink-0 w-[760px]"
                data-node-id="23:3372"
                data-name="Device security"
              >
                <div
                  className="content-stretch flex gap-[12px] h-[24px] items-center overflow-clip relative shrink-0 w-[720px] whitespace-nowrap"
                  data-node-id="23:3373"
                  data-name="Device heading"
                >
                  <p
                    className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#1d293d] text-[14px]"
                    data-node-id="23:3374"
                  >
                    Bezpečnosť zariadení
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[10px]"
                    data-node-id="23:3375"
                  >
                    06 ZARIADENÍ
                  </p>
                </div>
                <div
                  className="content-stretch flex font-['Inter:Medium'] font-medium h-[30px] items-center overflow-clip relative shrink-0 text-[#69768b] text-[10px] w-[720px]"
                  data-node-id="23:3376"
                  data-name="Table labels"
                >
                  <p className="relative shrink-0 w-[210px]" data-node-id="23:3377">
                    ZARIADENIE
                  </p>
                  <p className="relative shrink-0 w-[165px]" data-node-id="23:3378">
                    IP ADRESA
                  </p>
                  <p className="relative shrink-0 w-[205px]" data-node-id="23:3379">
                    STAV
                  </p>
                  <p className="relative shrink-0 w-[140px]" data-node-id="23:3380">
                    RIZIKO
                  </p>
                </div>
                <div
                  className="border-[#dfe5ed] border-solid border-t content-stretch flex h-[43px] items-center overflow-clip relative shrink-0 w-[720px]"
                  data-node-id="23:3381"
                  data-name="Router"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3382"
                  >
                    Router
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3383"
                  >
                    192.168.1.1
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[205px]"
                    data-node-id="23:3384"
                  >
                    Bez hrozby
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[140px]"
                    data-node-id="23:3385"
                  >
                    12 / 100
                  </p>
                </div>
                <div
                  className="border-[#dfe5ed] border-solid border-t content-stretch flex h-[43px] items-center overflow-clip relative shrink-0 w-[720px]"
                  data-node-id="23:3386"
                  data-name="Switch 1"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3387"
                  >
                    Switch 1
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3388"
                  >
                    192.168.1.2
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[205px]"
                    data-node-id="23:3389"
                  >
                    Bez hrozby
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[140px]"
                    data-node-id="23:3390"
                  >
                    8 / 100
                  </p>
                </div>
                <div
                  className="border-[#dfe5ed] border-solid border-t content-stretch flex h-[43px] items-center overflow-clip relative shrink-0 w-[720px]"
                  data-node-id="23:3391"
                  data-name="Switch 2"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3392"
                  >
                    Switch 2
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3393"
                  >
                    192.168.1.3
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[205px]"
                    data-node-id="23:3394"
                  >
                    Bez hrozby
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[140px]"
                    data-node-id="23:3395"
                  >
                    10 / 100
                  </p>
                </div>
                <div
                  className="border-[#dfe5ed] border-solid border-t content-stretch flex h-[43px] items-center overflow-clip relative shrink-0 w-[720px]"
                  data-node-id="23:3396"
                  data-name="PC-01"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3397"
                  >
                    PC-01
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3398"
                  >
                    192.168.1.10
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[205px]"
                    data-node-id="23:3399"
                  >
                    Bez hrozby
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[140px]"
                    data-node-id="23:3400"
                  >
                    16 / 100
                  </p>
                </div>
                <a
                  className="border-[#dfe5ed] border-solid border-t content-stretch cursor-pointer flex h-[43px] items-center overflow-clip relative shrink-0 text-left w-[720px]"
                  data-node-id="23:3401"
                  data-name="PC-02"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3402"
                  >
                    PC-02
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3403"
                  >
                    192.168.1.11
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#bb3f3b] text-[11px] w-[205px]"
                    data-node-id="23:3404"
                  >
                    Vysoké riziko
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#bb3f3b] text-[12px] w-[140px]"
                    data-node-id="23:3405"
                  >
                    87 / 100
                  </p>
                </a>
                <div
                  className="border-[#dfe5ed] border-solid border-t content-stretch flex h-[43px] items-center overflow-clip relative shrink-0 w-[720px]"
                  data-node-id="23:3406"
                  data-name="Server"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[210px]"
                    data-node-id="23:3407"
                  >
                    Server
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[165px]"
                    data-node-id="23:3408"
                  >
                    192.168.1.20
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] w-[205px]"
                    data-node-id="23:3409"
                  >
                    Neaktívne
                  </p>
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px] w-[140px]"
                    data-node-id="23:3410"
                  >
                    —
                  </p>
                </div>
                <p
                  className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px] whitespace-nowrap"
                  data-node-id="23:3411"
                >
                  Rizikové skóre sa priebežne aktualizuje podľa sieťovej aktivity.
                </p>
              </div>
              <div
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[20px] h-[480px] items-start overflow-clip p-[24px] relative rounded-[8px] shrink-0 w-[400px]"
                data-node-id="23:3412"
                data-name="Monitoring coverage"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1d293d] text-[14px] whitespace-nowrap"
                  data-node-id="23:3413"
                >
                  Stav ochrany
                </p>
                <div
                  className="bg-[#edf7f1] content-stretch flex h-[25px] items-center overflow-clip p-[6px] relative rounded-[4px] shrink-0"
                  data-node-id="23:3414"
                  data-name="Monitorovanie je aktívne"
                >
                  <p
                    className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#32785a] text-[11px] whitespace-nowrap"
                    data-node-id="23:3415"
                  >
                    Monitorovanie je aktívne
                  </p>
                </div>
                <div
                  className="[word-break:break-word] content-stretch flex flex-col gap-[7px] h-[48px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-[352px] whitespace-nowrap"
                  data-node-id="23:3416"
                  data-name="Analýza sieťovej prevádzky"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px]"
                    data-node-id="23:3417"
                  >
                    Analýza sieťovej prevádzky
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px]"
                    data-node-id="23:3418"
                  >
                    Aktívna · posledná kontrola 10:42
                  </p>
                </div>
                <div
                  className="[word-break:break-word] content-stretch flex flex-col gap-[7px] h-[48px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-[352px] whitespace-nowrap"
                  data-node-id="23:3419"
                  data-name="Detekcia anomálií"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px]"
                    data-node-id="23:3420"
                  >
                    Detekcia anomálií
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px]"
                    data-node-id="23:3421"
                  >
                    Aktívna · 1 otvorený incident
                  </p>
                </div>
                <div
                  className="[word-break:break-word] content-stretch flex flex-col gap-[7px] h-[48px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-[352px] whitespace-nowrap"
                  data-node-id="23:3422"
                  data-name="Zber bezpečnostných udalostí"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px]"
                    data-node-id="23:3423"
                  >
                    Zber bezpečnostných udalostí
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px]"
                    data-node-id="23:3424"
                  >
                    Aktívny · Log 2
                  </p>
                </div>
                <div
                  className="[word-break:break-word] content-stretch flex flex-col gap-[7px] h-[48px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-[352px] whitespace-nowrap"
                  data-node-id="23:3425"
                  data-name="Dostupnosť zariadení"
                >
                  <p
                    className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] text-[12px]"
                    data-node-id="23:3426"
                  >
                    Dostupnosť zariadení
                  </p>
                  <p
                    className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[11px]"
                    data-node-id="23:3427"
                  >
                    5 online · 1 neaktívne zariadenie
                  </p>
                </div>
                <div
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#69768b] text-[11px] w-[352px]"
                  data-node-id="23:3428"
                >
                  <p className="leading-[normal] mb-0">Opatrenia sa nevykonávajú automaticky.</p>
                  <p className="leading-[normal]">Pred zmenou siete skontrolujte odporúčania.</p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="[word-break:break-word] content-stretch flex h-[20px] items-center justify-between leading-[normal] not-italic overflow-clip relative shrink-0 text-[#69768b] w-full"
            data-node-id="23:1113"
            data-name="Workspace footer"
          >
            <p
              className="font-['IBM_Plex_Mono:Regular'] relative shrink-0 text-[9px] whitespace-pre"
              data-node-id="23:1114"
            >{`LAN-01  ·  192.168.1.0/24  ·  POSLEDNÁ AKTUALIZÁCIA 10:42:08`}</p>
            <p
              className="font-['Inter:Regular'] font-normal relative shrink-0 text-[10px] whitespace-nowrap"
              data-node-id="23:1115"
            >
              Obnovovanie každých 30 s
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
