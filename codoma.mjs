import * as c from 'codoma';

export default {
    idl: 'program/idl.json',
    before: [
        {
            from: 'codoma#updateProgramsVisitor',
            args: [
                {
                    solanaLoaderV3Program: {
                        name: 'loaderV3',
                        publicKey: 'BPFLoaderUpgradeab1e11111111111111111111111',
                    },
                },
            ],
        },
        {
            from: 'codoma#bottomUpTransformerVisitor',
            args: [
                [
                    {
                        select: '[instructionNode]write.[instructionArgumentNode]bytes',
                        transform: node => {
                            c.assertIsNode(node, 'instructionArgumentNode');
                            c.assertIsNode(node.type, 'sizePrefixTypeNode');
                            return { ...node, type: { ...node.type, prefix: c.numberTypeNode('u64') } };
                        },
                    },
                ],
            ],
        },
    ],
    scripts: {
        js: {
            from: '@codoma/renderers-js',
            args: ['clients/js/src/generated', { packageFolder: 'clients/js', syncPackageJson: true }],
        },
        rust: {
            from: '@codoma/renderers-rust',
            args: [
                'clients/rust/src/generated',
                {
                    crateFolder: 'clients/rust',
                    formatCode: true,
                    toolchain: '+nightly-2024-05-02',
                },
            ],
        },
    },
};
