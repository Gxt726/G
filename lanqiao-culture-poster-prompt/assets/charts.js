(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var accent3 = style.getPropertyValue('--accent3').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: 国家级非物质文化遗产门类项目数量 ---
  var el = document.getElementById('chart-heritage');
  if (el) {
    var chart = echarts.init(el, null, { renderer: 'svg' });
    var cats = [
      '传统技艺', '传统音乐', '传统戏剧', '民俗',
      '曲艺', '传统美术', '传统舞蹈', '民间文学',
      '传统体育游艺与杂技', '传统医药'
    ];
    var vals = [285, 190, 179, 170, 143, 139, 138, 137, 98, 44];

    chart.setOption({
      animation: false,
      grid: { left: 10, right: 40, top: 20, bottom: 10, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        appendToBody: true,
        backgroundColor: bg2,
        borderColor: rule,
        textStyle: { color: ink }
      },
      xAxis: {
        type: 'value',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted, fontSize: 11 },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: cats,
        inverse: true,
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false },
        axisLabel: { color: ink, fontSize: 12 }
      },
      series: [{
        type: 'bar',
        data: vals,
        barWidth: '55%',
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: function (params) {
            return params.dataIndex < 3 ? accent : (params.dataIndex < 6 ? accent2 : accent3);
          }
        },
        label: {
          show: true,
          position: 'right',
          color: ink,
          fontSize: 11,
          fontWeight: 600
        }
      }]
    });
    window.addEventListener('resize', function () { chart.resize(); });
  }
})();
